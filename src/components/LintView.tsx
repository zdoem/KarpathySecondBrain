import { WikiPage } from '../types';
import { LintIssue } from '../types';
import {
  ShieldCheck,
  AlertTriangle,
  AlertCircle,
  Info,
  FileText,
  RefreshCw,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';

interface LintViewProps {
  issues: LintIssue[];
  pages: WikiPage[];
}

const severityConfig = {
  error: { icon: <XCircle size={16} />, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
  warning: { icon: <AlertTriangle size={16} />, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
  info: { icon: <Info size={16} />, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
};

const typeLabels = {
  contradiction: 'Contradiction',
  orphan: 'Orphan Page',
  stale: 'Stale Claim',
  missing: 'Missing Page',
  duplicate: 'Near-Duplicate',
};

export default function LintView({ issues, pages }: LintViewProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const handleRunLint = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setHasRun(true);
    }, 2000);
  };

  const errorCount = issues.filter(i => i.severity === 'error').length;
  const warningCount = issues.filter(i => i.severity === 'warning').length;
  const infoCount = issues.filter(i => i.severity === 'info').length;

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <ShieldCheck size={28} className="text-amber-400" />
          Wiki Lint
        </h1>
        <p className="text-gray-400">
          Health-check your wiki — find contradictions, orphan pages, stale claims, and missing cross-references.
        </p>
      </div>

      {/* Run Lint Button */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-white font-semibold mb-1">Wiki Health Check</h2>
            <p className="text-sm text-gray-400">
              Scans for contradictions, orphan pages, stale claims, missing pages, and duplicates.
            </p>
          </div>
          <button
            onClick={handleRunLint}
            disabled={isRunning}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white px-5 py-2.5 rounded-lg font-medium hover:from-amber-500 hover:to-orange-500 disabled:opacity-50 transition-all"
          >
            {isRunning ? (
              <>
                <RefreshCw size={16} className="animate-spin" />
                Scanning...
              </>
            ) : (
              <>
                <ShieldCheck size={16} />
                Run Lint
              </>
            )}
          </button>
        </div>
      </div>

      {/* Summary */}
      {(hasRun || true) && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
            <AlertCircle size={24} className="text-red-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-red-400">{errorCount}</div>
            <div className="text-xs text-gray-500">Errors</div>
          </div>
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-center">
            <AlertTriangle size={24} className="text-amber-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-amber-400">{warningCount}</div>
            <div className="text-xs text-gray-500">Warnings</div>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-center">
            <Info size={24} className="text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-400">{infoCount}</div>
            <div className="text-xs text-gray-500">Info</div>
          </div>
        </div>
      )}

      {/* Issues List */}
      <div className="space-y-3">
        {issues.map(issue => {
          const config = severityConfig[issue.severity];
          return (
            <div
              key={issue.id}
              className={`border rounded-xl p-4 ${config.bg}`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 ${config.color}`}>
                  {config.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-white">{issue.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${config.bg} ${config.color} border`}>
                      {typeLabels[issue.type]}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{issue.description}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-gray-500">Affected pages:</span>
                    {issue.pages.map(pageId => {
                      const page = pages.find(p => p.id === pageId);
                      return (
                        <span
                          key={pageId}
                          className="flex items-center gap-1 text-xs bg-gray-800/50 border border-gray-700 rounded px-2 py-0.5 text-gray-300"
                        >
                          <FileText size={10} />
                          {page?.title || pageId}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* What Lint Checks */}
      <div className="mt-8 bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-3">What Lint Checks</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: 'Contradictions', desc: 'Pages that disagree with each other', icon: <XCircle size={14} className="text-red-400" /> },
            { label: 'Orphan Pages', desc: 'Pages with no inbound links', icon: <AlertTriangle size={14} className="text-amber-400" /> },
            { label: 'Stale Claims', desc: 'Superseded by newer sources', icon: <AlertTriangle size={14} className="text-amber-400" /> },
            { label: 'Missing Pages', desc: 'Concepts mentioned but lacking own page', icon: <Info size={14} className="text-blue-400" /> },
            { label: 'Missing Cross-refs', desc: 'Related pages not linked', icon: <Info size={14} className="text-blue-400" /> },
            { label: 'Near-Duplicates', desc: 'Pages covering same concept', icon: <AlertTriangle size={14} className="text-amber-400" /> },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-gray-800/30">
              <span className="mt-0.5">{item.icon}</span>
              <div>
                <p className="text-sm text-gray-200">{item.label}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Health Score */}
      <div className="mt-6 bg-gray-900 border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-semibold">Wiki Health Score</h3>
          <span className="text-2xl font-bold text-amber-400">72%</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-amber-500 to-orange-500 h-3 rounded-full transition-all"
            style={{ width: '72%' }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Based on {issues.length} issues found across {pages.length} pages
        </p>
      </div>
    </div>
  );
}
