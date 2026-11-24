export interface WikiPage {
  id: string;
  title: string;
  category: 'source' | 'entity' | 'concept' | 'analysis' | 'overview';
  content: string;
  links: string[];
  sources: string[];
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

export interface RawSource {
  id: string;
  title: string;
  type: 'article' | 'pdf' | 'podcast' | 'note' | 'video';
  content: string;
  addedAt: string;
  status: 'pending' | 'processing' | 'ingested';
}

export interface LogEntry {
  id: string;
  date: string;
  type: 'ingest' | 'query' | 'lint' | 'update';
  title: string;
  details: string;
}

export interface LintIssue {
  id: string;
  type: 'contradiction' | 'orphan' | 'stale' | 'missing' | 'duplicate';
  severity: 'error' | 'warning' | 'info';
  title: string;
  description: string;
  pages: string[];
}

export interface QueryResult {
  question: string;
  answer: string;
  citations: string[];
  timestamp: string;
}

export type ViewType = 'dashboard' | 'ingest' | 'wiki' | 'query' | 'lint' | 'graph';
