import { useState, useEffect } from 'react';
import { ViewType, WikiPage, QueryResult } from './types';
import { StoreData, loadData, saveData, lintIssues } from './store';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import IngestView from './components/IngestView';
import WikiViewer from './components/WikiViewer';
import QueryView from './components/QueryView';
import LintView from './components/LintView';
import GraphView from './components/GraphView';

export default function App() {
  const [data, setData] = useState<StoreData>(loadData);
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [selectedPage, setSelectedPage] = useState<WikiPage | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const handlePageSelect = (page: WikiPage) => {
    setSelectedPage(page);
    setCurrentView('wiki');
  };

  const handleAddQuery = (query: QueryResult) => {
    setData(prev => ({
      ...prev,
      queries: [query, ...prev.queries],
      logs: [
        {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          type: 'query',
          title: query.question,
          details: `Answered from ${query.citations.length} pages`,
        },
        ...prev.logs,
      ],
    }));
  };

  const handleIngest = (title: string, type: 'article' | 'pdf' | 'podcast' | 'note' | 'video') => {
    const newSource = {
      id: `source-${Date.now()}`,
      title,
      type,
      content: `Ingested source: ${title}`,
      addedAt: new Date().toISOString(),
      status: 'ingested' as const,
    };

    const newPages: WikiPage[] = [
      {
        id: `source-${Date.now()}-summary`,
        title: `${title} — Summary`,
        category: 'source',
        content: `# ${title}\n\n**Status:** Ingested\n**Date:** ${new Date().toLocaleDateString()}\n\n## Summary\n\nAI-generated summary will appear here after processing...\n\n## Key Takeaways\n- Point 1\n- Point 2\n- Point 3\n\n## Related Pages\n- [[Overview]]`,
        links: ['overview'],
        sources: [newSource.id],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tags: ['source', type],
      },
    ];

    setData(prev => ({
      ...prev,
      sources: [...prev.sources, newSource],
      pages: [...prev.pages, ...newPages],
      logs: [
        {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          type: 'ingest',
          title,
          details: `Created 1 new page, updated 2 existing pages`,
        },
        ...prev.logs,
      ],
    }));
  };

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden">
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        pageCount={data.pages.length}
        sourceCount={data.sources.length}
      />
      <main className="flex-1 overflow-auto">
        {currentView === 'dashboard' && (
          <Dashboard data={data} onPageSelect={handlePageSelect} onViewChange={setCurrentView} />
        )}
        {currentView === 'ingest' && (
          <IngestView onIngest={handleIngest} sources={data.sources} />
        )}
        {currentView === 'wiki' && (
          <WikiViewer
            pages={data.pages}
            selectedPage={selectedPage}
            onPageSelect={setSelectedPage}
          />
        )}
        {currentView === 'query' && (
          <QueryView
            queries={data.queries}
            pages={data.pages}
            onAddQuery={handleAddQuery}
          />
        )}
        {currentView === 'lint' && (
          <LintView issues={lintIssues} pages={data.pages} />
        )}
        {currentView === 'graph' && (
          <GraphView pages={data.pages} onPageSelect={handlePageSelect} />
        )}
      </main>
    </div>
  );
}
