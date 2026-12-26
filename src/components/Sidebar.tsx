import { ViewType } from '../types';
import {
  LayoutDashboard,
  Upload,
  BookOpen,
  MessageSquare,
  ShieldCheck,
  GitBranch,
  Brain,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  isOpen: boolean;
  onToggle: () => void;
  pageCount: number;
  sourceCount: number;
}

const navItems: { view: ViewType; label: string; icon: React.ReactNode }[] = [
  { view: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { view: 'ingest', label: 'Ingest', icon: <Upload size={20} /> },
  { view: 'wiki', label: 'Wiki', icon: <BookOpen size={20} /> },
  { view: 'query', label: 'Query', icon: <MessageSquare size={20} /> },
  { view: 'lint', label: 'Lint', icon: <ShieldCheck size={20} /> },
  { view: 'graph', label: 'Graph', icon: <GitBranch size={20} /> },
];

export default function Sidebar({ currentView, onViewChange, isOpen, onToggle, pageCount, sourceCount }: SidebarProps) {
  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-16'
      } bg-gray-900 border-r border-gray-800 flex flex-col transition-all duration-300 relative`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Brain size={18} className="text-white" />
          </div>
          {isOpen && (
            <div>
              <h1 className="text-sm font-bold text-white">Second Brain</h1>
              <p className="text-xs text-gray-500">LLM Wiki</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1">
        {navItems.map(item => (
          <button
            key={item.view}
            onClick={() => onViewChange(item.view)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
              currentView === item.view
                ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
            }`}
          >
            <span className="flex-shrink-0">{item.icon}</span>
            {isOpen && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Stats */}
      {isOpen && (
        <div className="p-4 border-t border-gray-800 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Pages</span>
            <span className="text-gray-300 font-mono">{pageCount}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Sources</span>
            <span className="text-gray-300 font-mono">{sourceCount}</span>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
      >
        {isOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
      </button>
    </aside>
  );
}
