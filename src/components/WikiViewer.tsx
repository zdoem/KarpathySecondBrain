import { useState } from 'react';
import { WikiPage } from '../types';
import {
  BookOpen,
  FileText,
  Search,
  Tag,
  ArrowLeft,
  Link2,
  Calendar,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface WikiViewerProps {
  pages: WikiPage[];
  selectedPage: WikiPage | null;
  onPageSelect: (page: WikiPage) => void;
}

const categoryColors: Record<string, string> = {
  source: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  entity: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  concept: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  analysis: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  overview: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

export default function WikiViewer({ pages, selectedPage, onPageSelect }: WikiViewerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showDetail, setShowDetail] = useState(false);

  const handlePageClick = (page: WikiPage) => {
    onPageSelect(page);
    setShowDetail(true);
  };

  const handleBack = () => {
    setShowDetail(false);
    onPageSelect(null as unknown as WikiPage);
  };

  const filteredPages = pages.filter(page => {
    const matchesSearch = page.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      page.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || page.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', 'source', 'entity', 'concept', 'analysis', 'overview'];

  if (showDetail && selectedPage) {
    return (
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        {/* Back button */}
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          <span className="text-sm">Back to all pages</span>
        </button>

        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <span className={`px-2.5 py-1 rounded-md text-xs font-medium border ${categoryColors[selectedPage.category]}`}>
              {selectedPage.category}
            </span>
            {selectedPage.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 text-xs text-gray-500">
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-bold text-white">{selectedPage.title}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              Updated {new Date(selectedPage.updatedAt).toLocaleDateString()}
            </span>
            <span className="flex items-center gap-1">
              <Link2 size={12} />
              {selectedPage.links.length} links
            </span>
            <span className="flex items-center gap-1">
              <FileText size={12} />
              {selectedPage.sources.length} sources
            </span>
          </div>
        </div>

        {/* Page Content */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 prose prose-invert max-w-none">
          <ReactMarkdown
            components={{
              h1: ({ children }) => <h1 className="text-2xl font-bold text-white mt-6 mb-3 first:mt-0">{children}</h1>,
              h2: ({ children }) => <h2 className="text-xl font-semibold text-white mt-6 mb-2">{children}</h2>,
              h3: ({ children }) => <h3 className="text-lg font-medium text-gray-200 mt-4 mb-2">{children}</h3>,
              p: ({ children }) => <p className="text-gray-300 mb-3 leading-relaxed">{children}</p>,
              ul: ({ children }) => <ul className="list-disc list-inside text-gray-300 mb-3 space-y-1">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal list-inside text-gray-300 mb-3 space-y-1">{children}</ol>,
              li: ({ children }) => <li className="text-gray-300">{children}</li>,
              code: ({ children }) => <code className="bg-gray-800 text-violet-300 px-1.5 py-0.5 rounded text-sm">{children}</code>,
              pre: ({ children }) => <pre className="bg-gray-800 rounded-lg p-4 overflow-x-auto mb-3">{children}</pre>,
              blockquote: ({ children }) => <blockquote className="border-l-4 border-violet-500 pl-4 italic text-gray-400 my-3">{children}</blockquote>,
              table: ({ children }) => <div className="overflow-x-auto mb-3"><table className="w-full text-sm">{children}</table></div>,
              th: ({ children }) => <th className="bg-gray-800 text-gray-200 px-3 py-2 text-left border border-gray-700">{children}</th>,
              td: ({ children }) => <td className="text-gray-300 px-3 py-2 border border-gray-700">{children}</td>,
              strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
              a: ({ children }) => <span className="text-violet-400 underline">{children}</span>,
            }}
          >
            {selectedPage.content}
          </ReactMarkdown>
        </div>

        {/* Linked Pages */}
        {selectedPage.links.length > 0 && (
          <div className="mt-6 bg-gray-900 border border-gray-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2">
              <Link2 size={14} />
              Linked Pages
            </h3>
            <div className="flex flex-wrap gap-2">
              {selectedPage.links.map(linkId => {
                const linkedPage = pages.find(p => p.id === linkId);
                if (!linkedPage) return null;
                return (
                  <button
                    key={linkId}
                    onClick={() => handlePageClick(linkedPage)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 hover:text-white hover:border-violet-500/50 transition-all"
                  >
                    <FileText size={12} className="text-violet-400" />
                    {linkedPage.title}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <BookOpen size={28} className="text-emerald-400" />
          Wiki Pages
        </h1>
        <p className="text-gray-400">Browse your knowledge base — all pages generated and maintained by AI</p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search pages..."
            className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-2 rounded-lg text-xs font-medium capitalize transition-all ${
                filterCategory === cat
                  ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                  : 'bg-gray-900 text-gray-400 border border-gray-800 hover:border-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Pages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredPages.map(page => (
          <button
            key={page.id}
            onClick={() => handlePageClick(page)}
            className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-left hover:border-gray-700 hover:bg-gray-800/30 transition-all group"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors line-clamp-1">
                {page.title}
              </h3>
              <span className={`px-2 py-0.5 rounded text-xs border flex-shrink-0 ${categoryColors[page.category]}`}>
                {page.category}
              </span>
            </div>
            <p className="text-xs text-gray-500 line-clamp-2 mb-3">
              {page.content.replace(/[#*`\[\]]/g, '').slice(0, 120)}...
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-600">
              <span className="flex items-center gap-1">
                <Link2 size={10} />
                {page.links.length} links
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={10} />
                {new Date(page.updatedAt).toLocaleDateString()}
              </span>
            </div>
          </button>
        ))}
      </div>

      {filteredPages.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <BookOpen size={40} className="mx-auto mb-3 opacity-50" />
          <p>No pages found</p>
        </div>
      )}
    </div>
  );
}
