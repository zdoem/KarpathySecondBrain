import { useState } from 'react';
import { WikiPage, QueryResult } from '../types';
import {
  MessageSquare,
  Send,
  FileText,
  Clock,
  Sparkles,
  Loader2,
} from 'lucide-react';

interface QueryViewProps {
  queries: QueryResult[];
  pages: WikiPage[];
  onAddQuery: (query: QueryResult) => void;
}

export default function QueryView({ queries, pages, onAddQuery }: QueryViewProps) {
  const [question, setQuestion] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const simulateQuery = () => {
    if (!question.trim()) return;
    setIsSearching(true);

    setTimeout(() => {
      // Simulate finding relevant pages
      const relevantPages = pages.filter(p =>
        p.content.toLowerCase().includes(question.toLowerCase().split(' ')[0]) ||
        p.title.toLowerCase().includes(question.toLowerCase().split(' ')[0])
      ).slice(0, 3);

      const citations = relevantPages.length > 0
        ? relevantPages.map(p => p.id)
        : pages.slice(0, 2).map(p => p.id);

      const answer = generateSimulatedAnswer(question, relevantPages);

      onAddQuery({
        question: question.trim(),
        answer,
        citations,
        timestamp: new Date().toISOString(),
      });

      setQuestion('');
      setIsSearching(false);
    }, 2000);
  };

  const suggestedQuestions = [
    'What is the LLM Wiki pattern?',
    'How does RAG compare to the wiki approach?',
    'Who proposed the Memex concept?',
    'What are the main use cases?',
    'How does the ingest workflow work?',
  ];

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <MessageSquare size={28} className="text-cyan-400" />
          Query Your Wiki
        </h1>
        <p className="text-gray-400">
          Ask anything — answers are synthesized from your wiki with citations. Good answers get saved as new pages.
        </p>
      </div>

      {/* Query Input */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 mb-6">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={question}
              onChange={e => setQuestion(e.target.value)}
              placeholder="Ask a question about your knowledge base..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
              onKeyDown={e => e.key === 'Enter' && simulateQuery()}
            />
          </div>
          <button
            onClick={simulateQuery}
            disabled={!question.trim() || isSearching}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-5 py-3 rounded-lg font-medium hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            {isSearching ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>

        {/* Suggested Questions */}
        <div className="mt-4">
          <p className="text-xs text-gray-500 mb-2">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => setQuestion(q)}
                className="text-xs bg-gray-800 border border-gray-700 rounded-full px-3 py-1.5 text-gray-400 hover:text-cyan-300 hover:border-cyan-500/30 transition-all"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Processing Indicator */}
      {isSearching && (
        <div className="bg-gray-900 border border-cyan-500/30 rounded-xl p-5 mb-6 animate-pulse">
          <div className="flex items-center gap-3">
            <Sparkles size={20} className="text-cyan-400" />
            <div>
              <p className="text-sm text-cyan-300 font-medium">Searching your wiki...</p>
              <p className="text-xs text-gray-500 mt-0.5">Reading index → finding relevant pages → synthesizing answer</p>
            </div>
          </div>
        </div>
      )}

      {/* Query Results */}
      <div className="space-y-4">
        {queries.map((query, i) => (
          <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            {/* Question */}
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <MessageSquare size={14} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-white font-medium">{query.question}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                  <Clock size={10} />
                  {new Date(query.timestamp).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Answer */}
            <div className="ml-11">
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 mb-3">
                <p className="text-gray-300 text-sm leading-relaxed">{query.answer}</p>
              </div>

              {/* Citations */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-gray-500">Cited from:</span>
                {query.citations.map(citationId => {
                  const citedPage = pages.find(p => p.id === citationId);
                  return (
                    <span
                      key={citationId}
                      className="flex items-center gap-1 text-xs bg-violet-500/10 border border-violet-500/20 rounded-md px-2 py-1 text-violet-300"
                    >
                      <FileText size={10} />
                      {citedPage?.title || citationId}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {queries.length === 0 && !isSearching && (
        <div className="text-center py-12 text-gray-500">
          <Sparkles size={40} className="mx-auto mb-3 opacity-50" />
          <p className="text-sm">No queries yet. Ask a question to get started!</p>
          <p className="text-xs mt-1 text-gray-600">Answers are synthesized from your wiki with citations</p>
        </div>
      )}
    </div>
  );
}

function generateSimulatedAnswer(question: string, relevantPages: WikiPage[]): string {
  const q = question.toLowerCase();
  
  if (q.includes('llm wiki') || q.includes('pattern')) {
    return 'The LLM Wiki pattern, proposed by Andrej Karpathy, is a method for building personal knowledge bases where the LLM incrementally builds and maintains a persistent wiki. Instead of RAG (retrieving from raw documents at query time), the LLM reads each new source, writes summaries, updates related pages (sometimes 10-15 at once), and maintains cross-references. The wiki is a "persistent, compounding artifact" that gets richer with every source added and question asked.';
  }
  if (q.includes('rag') || q.includes('compare') || q.includes('vs')) {
    return 'RAG retrieves from raw documents at query time — the LLM re-derives knowledge from scratch on every question with no accumulation. The LLM Wiki approach compiles knowledge once into a persistent wiki that is kept current. Cross-references are already built, contradictions already flagged, and synthesis already reflects everything you\'ve read. The wiki works best as a map/synthesis layer, and combining it with source retrieval gives the best results for precise factual questions.';
  }
  if (q.includes('memex') || q.includes('bush') || q.includes('vannevar')) {
    return 'Vannevar Bush proposed the Memex in his 1945 essay "As We May Think." It was envisioned as a personal, curated knowledge store with associative trails between documents — remarkably similar to the modern LLM Wiki pattern. Bush\'s vision was private, actively curated, with connections between documents as valuable as the documents themselves. The missing piece was who does the maintenance — and that\'s exactly what LLMs now handle.';
  }
  if (q.includes('use case') || q.includes('applications')) {
    return 'Key use cases include: (1) Personal — tracking goals, health, self-improvement; (2) Research — going deep on a topic over weeks/months; (3) Reading — building companion wikis for books with characters, themes, plot threads; (4) Business/Team — internal wiki fed by Slack, meetings, documents; (5) Competitive analysis, due diligence, trip planning, course notes, and hobby deep-dives.';
  }
  if (q.includes('ingest') || q.includes('workflow')) {
    return 'The ingest workflow: (1) Drop source into raw/ folder; (2) LLM reads the source; (3) Discusses key takeaways with you; (4) Writes a summary page; (5) Updates the index; (6) Updates relevant entity and concept pages across the wiki; (7) Appends entry to the log. A single source might touch 10-15 wiki pages. You can ingest interactively (staying involved) or in batch mode.';
  }
  
  // Default answer
  if (relevantPages.length > 0) {
    return `Based on your wiki, here's what I found: ${relevantPages[0].content.replace(/[#*`\[\]]/g, '').slice(0, 300)}... This information was synthesized from ${relevantPages.length} relevant page(s) in your knowledge base.`;
  }
  return 'I searched through your wiki but couldn\'t find specific information matching your question. Try rephrasing or adding a new source that covers this topic.';
}
