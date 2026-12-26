import { StoreData } from '../store';
import { WikiPage, ViewType } from '../types';
import {
  FileText,
  Database,
  Link2,
  Clock,
  TrendingUp,
  ArrowRight,
  Zap,
  BookOpen,
  AlertTriangle,
} from 'lucide-react';

interface DashboardProps {
  data: StoreData;
  onPageSelect: (page: WikiPage) => void;
  onViewChange: (view: ViewType) => void;
}

export default function Dashboard({ data, onPageSelect, onViewChange }: DashboardProps) {
  const recentPages = [...data.pages]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  const totalLinks = data.pages.reduce((acc, p) => acc + p.links.length, 0);

  const stats = [
    { label: 'Wiki Pages', value: data.pages.length, icon: <FileText size={20} />, color: 'from-violet-500 to-purple-600' },
    { label: 'Sources', value: data.sources.length, icon: <Database size={20} />, color: 'from-cyan-500 to-blue-600' },
    { label: 'Cross-refs', value: totalLinks, icon: <Link2 size={20} />, color: 'from-emerald-500 to-green-600' },
    { label: 'Queries', value: data.queries.length, icon: <TrendingUp size={20} />, color: 'from-amber-500 to-orange-600' },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Your personal knowledge base at a glance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors"
          >
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3`}>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <button
          onClick={() => onViewChange('ingest')}
          className="bg-gradient-to-r from-violet-600/20 to-purple-600/20 border border-violet-500/30 rounded-xl p-5 text-left hover:border-violet-400/50 transition-all group"
        >
          <Zap size={24} className="text-violet-400 mb-2" />
          <h3 className="text-white font-semibold mb-1">Ingest Source</h3>
          <p className="text-sm text-gray-400">Drop a PDF, article, or podcast</p>
          <ArrowRight size={16} className="text-violet-400 mt-3 group-hover:translate-x-1 transition-transform" />
        </button>
        <button
          onClick={() => onViewChange('query')}
          className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/30 rounded-xl p-5 text-left hover:border-cyan-400/50 transition-all group"
        >
          <BookOpen size={24} className="text-cyan-400 mb-2" />
          <h3 className="text-white font-semibold mb-1">Ask a Question</h3>
          <p className="text-sm text-gray-400">Query your entire wiki</p>
          <ArrowRight size={16} className="text-cyan-400 mt-3 group-hover:translate-x-1 transition-transform" />
        </button>
        <button
          onClick={() => onViewChange('lint')}
          className="bg-gradient-to-r from-amber-600/20 to-orange-600/20 border border-amber-500/30 rounded-xl p-5 text-left hover:border-amber-400/50 transition-all group"
        >
          <AlertTriangle size={24} className="text-amber-400 mb-2" />
          <h3 className="text-white font-semibold mb-1">Run Lint</h3>
          <p className="text-sm text-gray-400">Check wiki health & consistency</p>
          <ArrowRight size={16} className="text-amber-400 mt-3 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Clock size={18} className="text-gray-400" />
            Recent Activity
          </h2>
          <div className="space-y-3">
            {data.logs.slice(0, 6).map(log => (
              <div key={log.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-800/50 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  log.type === 'ingest' ? 'bg-violet-400' :
                  log.type === 'query' ? 'bg-cyan-400' :
                  log.type === 'lint' ? 'bg-amber-400' :
                  'bg-emerald-400'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-200 truncate">{log.title}</p>
                  <p className="text-xs text-gray-500">{log.details}</p>
                </div>
                <span className="text-xs text-gray-600 flex-shrink-0">
                  {new Date(log.date).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Updated Pages */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <FileText size={18} className="text-gray-400" />
            Recently Updated
          </h2>
          <div className="space-y-2">
            {recentPages.map(page => (
              <button
                key={page.id}
                onClick={() => onPageSelect(page)}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800/50 transition-colors text-left group"
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  page.category === 'source' ? 'bg-violet-500/20 text-violet-400' :
                  page.category === 'entity' ? 'bg-cyan-500/20 text-cyan-400' :
                  page.category === 'concept' ? 'bg-emerald-500/20 text-emerald-400' :
                  page.category === 'analysis' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  <FileText size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-200 truncate group-hover:text-white transition-colors">{page.title}</p>
                  <p className="text-xs text-gray-500 capitalize">{page.category} · {page.links.length} links</p>
                </div>
                <ArrowRight size={14} className="text-gray-600 group-hover:text-gray-400 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Architecture Diagram */}
      <div className="mt-8 bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Architecture</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-center w-48">
            <Database size={24} className="text-violet-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-white">Raw Sources</p>
            <p className="text-xs text-gray-500 mt-1">PDFs, articles, podcasts</p>
          </div>
          <div className="text-violet-400 text-2xl">→</div>
          <div className="bg-gradient-to-br from-violet-600/20 to-cyan-600/20 border border-violet-500/30 rounded-lg p-4 text-center w-48">
            <Zap size={24} className="text-cyan-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-white">LLM Processing</p>
            <p className="text-xs text-gray-500 mt-1">Summarize, link, update</p>
          </div>
          <div className="text-cyan-400 text-2xl">→</div>
          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-center w-48">
            <BookOpen size={24} className="text-emerald-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-white">Wiki</p>
            <p className="text-xs text-gray-500 mt-1">Structured knowledge</p>
          </div>
        </div>
      </div>
    </div>
  );
}
