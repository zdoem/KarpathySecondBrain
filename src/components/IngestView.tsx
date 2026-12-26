import { useState } from 'react';
import { RawSource } from '../types';
import {
  Upload,
  FileText,
  File,
  Headphones,
  StickyNote,
  Video,
  CheckCircle2,
  Loader2,
  Clock,
  Plus,
} from 'lucide-react';

interface IngestViewProps {
  onIngest: (title: string, type: 'article' | 'pdf' | 'podcast' | 'note' | 'video') => void;
  sources: RawSource[];
}

const typeIcons = {
  article: <FileText size={16} className="text-violet-400" />,
  pdf: <File size={16} className="text-red-400" />,
  podcast: <Headphones size={16} className="text-cyan-400" />,
  note: <StickyNote size={16} className="text-amber-400" />,
  video: <Video size={16} className="text-emerald-400" />,
};

const statusIcons = {
  pending: <Clock size={14} className="text-amber-400" />,
  processing: <Loader2 size={14} className="text-cyan-400 animate-spin" />,
  ingested: <CheckCircle2 size={14} className="text-emerald-400" />,
};

export default function IngestView({ onIngest, sources }: IngestViewProps) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'article' | 'pdf' | 'podcast' | 'note' | 'video'>('article');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleIngest = () => {
    if (!title.trim()) return;
    setIsProcessing(true);
    setTimeout(() => {
      onIngest(title.trim(), type);
      setTitle('');
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Upload size={28} className="text-violet-400" />
          Ingest Sources
        </h1>
        <p className="text-gray-400">
          Drop a PDF, article, podcast, or note. The AI reads it, writes a summary, and updates every related page.
        </p>
      </div>

      {/* Ingest Form */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Add New Source</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Source Title / URL</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g., Attention Is All You Need, or paste a URL..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
              onKeyDown={e => e.key === 'Enter' && handleIngest()}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Source Type</label>
            <div className="flex flex-wrap gap-2">
              {(['article', 'pdf', 'podcast', 'note', 'video'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm transition-all ${
                    type === t
                      ? 'bg-violet-600/20 border-violet-500/50 text-violet-300'
                      : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  {typeIcons[t]}
                  <span className="capitalize">{t}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleIngest}
            disabled={!title.trim() || isProcessing}
            className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-violet-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isProcessing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Plus size={18} />
                Ingest Source
              </>
            )}
          </button>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-gray-800/50 border border-gray-700 rounded-lg p-4">
          <p className="text-sm text-gray-400">
            <span className="text-violet-400 font-medium">What happens during ingest:</span>{' '}
            The LLM reads the source → writes a summary page → updates the index → updates relevant entity and concept pages → appends to log. A single source might touch 10-15 wiki pages.
          </p>
        </div>
      </div>

      {/* Sources List */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">
          All Sources ({sources.length})
        </h2>
        <div className="space-y-2">
          {sources.map(source => (
            <div
              key={source.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800/50 transition-colors"
            >
              {typeIcons[source.type]}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-200 truncate">{source.title}</p>
                <p className="text-xs text-gray-500">
                  Added {new Date(source.addedAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {statusIcons[source.status]}
                <span className={`text-xs capitalize ${
                  source.status === 'ingested' ? 'text-emerald-400' :
                  source.status === 'processing' ? 'text-cyan-400' :
                  'text-amber-400'
                }`}>
                  {source.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
