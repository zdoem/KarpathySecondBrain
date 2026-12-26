import { WikiPage, RawSource, LogEntry, LintIssue, QueryResult } from './types';

const STORAGE_KEY = 'second-brain-data';

export interface StoreData {
  pages: WikiPage[];
  sources: RawSource[];
  logs: LogEntry[];
  queries: QueryResult[];
}

const defaultData: StoreData = {
  pages: [
    {
      id: 'overview',
      title: 'Overview',
      category: 'overview',
      content: `# Knowledge Base Overview\n\nThis is your personal LLM-powered wiki — a **persistent, compounding artifact** that grows richer with every source you add and every question you ask.\n\n## Architecture\n\n- **Raw Sources** → Your curated collection (articles, papers, podcasts)\n- **Wiki** → LLM-generated markdown pages (summaries, entities, concepts)\n- **Schema** → Configuration that guides the LLM\n\n## Key Operations\n\n1. **Ingest** — Drop a source, AI reads it, writes summary, updates related pages\n2. **Query** — Ask anything, get answers with citations from the wiki\n3. **Lint** — Audit the wiki for contradictions, orphans, stale claims\n\n## Stats\n- Total pages: 12\n- Sources ingested: 5\n- Cross-references: 28\n- Last lint: 2 hours ago`,
      links: ['llm-wiki-pattern', 'rag-vs-wiki', 'memex'],
      sources: [],
      createdAt: '2026-04-01T10:00:00Z',
      updatedAt: '2026-04-04T14:30:00Z',
      tags: ['overview', 'meta'],
    },
    {
      id: 'llm-wiki-pattern',
      title: 'LLM Wiki Pattern',
      category: 'concept',
      content: `# LLM Wiki Pattern\n\nA pattern for building personal knowledge bases using LLMs, proposed by **Andrej Karpathy**.\n\n## Core Idea\n\nInstead of RAG (retrieving from raw documents at query time), the LLM **incrementally builds and maintains a persistent wiki** — a structured, interlinked collection of markdown files.\n\nWhen you add a new source:\n1. LLM reads it\n2. Writes a summary page\n3. Updates every related page (sometimes 10-15 at once)\n4. Links it to everything already saved\n\n## Key Difference from RAG\n\n| Aspect | RAG | LLM Wiki |\n|--------|-----|----------|\n| Knowledge | Re-derived each query | Compiled once, kept current |\n| Cross-refs | Discovered at query time | Already built |\n| Contradictions | Missed | Flagged during ingest |\n| Maintenance | None | Continuous by LLM |\n\n## Why It Works\n\nThe tedious part of maintaining a knowledge base is the **bookkeeping** — updating cross-references, keeping summaries current, noting contradictions. Humans abandon wikis because maintenance burden grows faster than value. LLMs don't get bored.\n\n## Related Concepts\n- [[Memex]] — Vannevar Bush's 1945 vision\n- [[RAG vs Wiki]] — Comparison of approaches\n- [[Knowledge Compilation]] — The core mechanism`,
      links: ['memex', 'rag-vs-wiki', 'andrej-karpathy', 'knowledge-compilation'],
      sources: ['karpathy-gist'],
      createdAt: '2026-04-02T09:00:00Z',
      updatedAt: '2026-04-04T11:00:00Z',
      tags: ['AI', 'knowledge-management', 'pattern'],
    },
    {
      id: 'memex',
      title: 'Memex',
      category: 'concept',
      content: `# Memex\n\nA hypothetical device described by **Vannevar Bush** in his 1945 essay *"As We May Think"*.\n\n## Description\n\nThe Memex was envisioned as a personal, curated knowledge store with **associative trails** between documents. Bush's vision was closer to the LLM Wiki than to what the web became:\n\n- Private, actively curated\n- Connections between documents as valuable as the documents themselves\n- The missing piece was: *who does the maintenance?*\n\n## Connection to LLM Wiki\n\nKarpathy explicitly notes that the LLM Wiki pattern is related in spirit to the Memex. The LLM handles the maintenance that Bush couldn't solve.\n\n> "The part he couldn't solve was who does the maintenance. The LLM handles that." — Karpathy\n\n## Key Properties\n- Personal knowledge store\n- Associative trails (links)\n- Actively curated\n- Persistent, compounding\n\n## Related\n- [[LLM Wiki Pattern]]\n- [[Vannevar Bush]]`,
      links: ['llm-wiki-pattern', 'vannevar-bush'],
      sources: ['as-we-may-think'],
      createdAt: '2026-04-02T09:30:00Z',
      updatedAt: '2026-04-03T15:00:00Z',
      tags: ['history', 'knowledge-management', 'hypertext'],
    },
    {
      id: 'rag-vs-wiki',
      title: 'RAG vs Wiki Approach',
      category: 'analysis',
      content: `# RAG vs Wiki: A Comparison\n\n## Traditional RAG\n\nYou upload files → LLM retrieves chunks at query time → generates answer.\n\n**Problem:** The LLM is rediscovering knowledge from scratch on every question. No accumulation.\n\n## LLM Wiki\n\nYou add sources → LLM builds/maintains wiki → queries search the wiki.\n\n**Advantage:** Knowledge is compiled once and kept current. Cross-references already exist.\n\n## When Each Works Best\n\n| Use Case | Best Approach |\n|----------|---------------|\n| Precise factual lookup | RAG (or RAG + Wiki) |\n| Broad synthesis | Wiki |\n| Evolving knowledge | Wiki |\n| One-off questions | RAG |\n| Compounding knowledge | Wiki |\n\n## Hybrid Approach\n\nThe wiki works best as a **map** (index) and synthesis layer, not as the sole answer source. Adding cited source pages back recovers precision.\n\n## Related\n- [[LLM Wiki Pattern]]\n- [[Knowledge Compilation]]`,
      links: ['llm-wiki-pattern', 'knowledge-compilation'],
      sources: ['karpathy-gist', 'finance-bench-eval'],
      createdAt: '2026-04-02T10:00:00Z',
      updatedAt: '2026-04-04T09:00:00Z',
      tags: ['AI', 'RAG', 'comparison'],
    },
    {
      id: 'andrej-karpathy',
      title: 'Andrej Karpathy',
      category: 'entity',
      content: `# Andrej Karpathy\n\nAI researcher, educator, and former Director of AI at Tesla.\n\n## Key Contributions\n- **LLM Wiki Pattern** — Proposed the idea of LLM-maintained personal knowledge bases\n- **Neural Networks: Zero to Hero** — Popular YouTube series\n- **nanoGPT** — Minimal GPT implementation\n- **Former roles**: OpenAI, Tesla AI Director\n\n## The LLM Wiki Idea\n\nIn April 2026, Karpathy shared a gist describing a pattern where:\n- You stop writing notes yourself\n- You stop organizing folders\n- You drop sources into a folder and say "ingest this"\n- The AI does all the bookkeeping\n\n> "3 folders. 1 idea file. ~5 minutes. Millions of people saw this idea. Almost nobody actually set it up."\n\n## Related\n- [[LLM Wiki Pattern]]`,
      links: ['llm-wiki-pattern'],
      sources: ['karpathy-gist'],
      createdAt: '2026-04-02T10:30:00Z',
      updatedAt: '2026-04-02T10:30:00Z',
      tags: ['person', 'AI', 'researcher'],
    },
    {
      id: 'knowledge-compilation',
      title: 'Knowledge Compilation',
      category: 'concept',
      content: `# Knowledge Compilation\n\nThe process of transforming raw, unstructured information into structured, interconnected knowledge.\n\n## In LLM Wiki Context\n\nInstead of re-deriving knowledge on every query (RAG), the wiki **compiles** knowledge once:\n1. Read the source\n2. Extract key information\n3. Integrate into existing wiki\n4. Update entity pages, concept pages\n5. Note contradictions\n6. Strengthen or challenge existing synthesis\n\n## Compiler vs Interpreter Analogy\n\n- **RAG = Interpreter**: processes raw code (documents) at runtime (query time)\n- **Wiki = Compiler**: compiles code (sources) into optimized form (wiki) ahead of time\n\n## Trade-offs\n\n- Compilation takes upfront cost\n- But queries become faster and more accurate\n- Knowledge compounds over time\n\n## Related\n- [[LLM Wiki Pattern]]\n- [[RAG vs Wiki Approach]]`,
      links: ['llm-wiki-pattern', 'rag-vs-wiki'],
      sources: ['karpathy-gist'],
      createdAt: '2026-04-02T11:00:00Z',
      updatedAt: '2026-04-03T14:00:00Z',
      tags: ['concept', 'knowledge-management'],
    },
    {
      id: 'vannevar-bush',
      title: 'Vannevar Bush',
      category: 'entity',
      content: `# Vannevar Bush\n\nAmerican engineer and science administrator (1890–1974).\n\n## Key Work\n\n### "As We May Think" (1945)\n\nA visionary essay describing the **Memex** — a device for augmenting human memory with associative trails between documents.\n\n## Relevance to LLM Wiki\n\nBush's Memex anticipated the LLM Wiki pattern by 80 years:\n- Personal, curated knowledge store ✓\n- Associative trails (links between documents) ✓\n- The missing piece: automated maintenance → solved by LLMs\n\n## Related\n- [[Memex]]\n- [[LLM Wiki Pattern]]`,
      links: ['memex', 'llm-wiki-pattern'],
      sources: ['as-we-may-think'],
      createdAt: '2026-04-02T11:30:00Z',
      updatedAt: '2026-04-02T11:30:00Z',
      tags: ['person', 'history', 'hypertext'],
    },
    {
      id: 'obsidian-integration',
      title: 'Obsidian Integration',
      category: 'concept',
      content: `# Obsidian Integration\n\nThe LLM Wiki works naturally with **Obsidian** as the viewing interface.\n\n## Setup\n\n- Obsidian reads the wiki folder directly (markdown files)\n- Graph view shows connections between pages\n- Backlinks work automatically via [[wikilinks]]\n\n## Recommended Plugins\n\n1. **Dataview** — Query page frontmatter for dynamic tables\n2. **Web Clipper** — Save articles directly to raw/ folder\n3. **Front Matter Title** — Display titles on graph nodes\n\n## Workflow\n\n1. LLM agent on one side, Obsidian on the other\n2. LLM makes edits based on conversation\n3. You browse results in real time in Obsidian\n4. Follow links, check graph view, read updated pages\n\n> "Obsidian is the IDE; the LLM is the programmer; the wiki is the codebase." — Karpathy\n\n## Related\n- [[LLM Wiki Pattern]]`,
      links: ['llm-wiki-pattern'],
      sources: ['karpathy-gist'],
      createdAt: '2026-04-03T09:00:00Z',
      updatedAt: '2026-04-03T09:00:00Z',
      tags: ['tools', 'obsidian', 'workflow'],
    },
    {
      id: 'wiki-lint',
      title: 'Wiki Lint Operation',
      category: 'concept',
      content: `# Wiki Lint\n\nPeriodic health-check of the wiki. The LLM audits itself for:\n\n## What Lint Checks\n\n1. **Contradictions** — Pages that disagree with each other\n2. **Orphan pages** — Pages with no inbound links\n3. **Stale claims** — Superseded by newer sources\n4. **Missing pages** — Concepts mentioned but lacking own page\n5. **Missing cross-references** — Related pages not linked\n6. **Data gaps** — Could be filled with web search\n\n## Why It Matters\n\nAs the wiki grows, inconsistencies accumulate. Lint catches them before they compound.\n\n## Example Output\n\n\`\`\`\n⚠ Contradiction: "Transformer efficiency" page says 95%, \n  "GPU comparison" page says 87% (from newer source)\n⚠ Orphan: "Batch normalization" has no inbound links\n⚠ Missing: "Flash attention" mentioned 4 times, no page\nℹ Stale: "GPT-4 benchmarks" page last updated 3 months ago\n\`\`\`\n\n## Related\n- [[LLM Wiki Pattern]]\n- [[Knowledge Compilation]]`,
      links: ['llm-wiki-pattern', 'knowledge-compilation'],
      sources: ['karpathy-gist'],
      createdAt: '2026-04-03T10:00:00Z',
      updatedAt: '2026-04-04T14:00:00Z',
      tags: ['maintenance', 'quality', 'operation'],
    },
    {
      id: 'ingest-workflow',
      title: 'Ingest Workflow',
      category: 'concept',
      content: `# Ingest Workflow\n\nThe process of adding a new source to the wiki.\n\n## Steps\n\n1. **Drop source** into raw/ folder (PDF, article, podcast transcript)\n2. **LLM reads** the source\n3. **Discusses** key takeaways with you\n4. **Writes** a summary page in wiki/sources/\n5. **Updates** the index (index.md)\n6. **Updates** relevant entity and concept pages\n7. **Appends** entry to the log (log.md)\n\n## Scale\n\nA single source might touch **10-15 wiki pages**.\n\n## Modes\n\n- **Interactive**: Stay involved, read summaries, guide emphasis\n- **Batch**: Process many sources with less supervision\n\n## Tips\n\n- Use Obsidian Web Clipper for articles\n- Download images locally for LLM access\n- Ingest one at a time for best results\n\n## Related\n- [[LLM Wiki Pattern]]\n- [[Wiki Lint Operation]]`,
      links: ['llm-wiki-pattern', 'wiki-lint', 'obsidian-integration'],
      sources: ['karpathy-gist'],
      createdAt: '2026-04-03T11:00:00Z',
      updatedAt: '2026-04-04T10:00:00Z',
      tags: ['workflow', 'operation', 'ingest'],
    },
    {
      id: 'query-operation',
      title: 'Query Operation',
      category: 'concept',
      content: `# Query Operation\n\nAsk questions against the wiki and get answers with citations.\n\n## How It Works\n\n1. LLM reads the **index** to find relevant pages\n2. Drills into those pages\n3. Synthesizes an answer with **citations**\n4. **Key insight**: Good answers can be filed back as new wiki pages!\n\n## Output Formats\n\n- Markdown page\n- Comparison table\n- Slide deck (Marp)\n- Chart (matplotlib)\n- Canvas\n\n## Compounding Effect\n\n> "Good answers can be filed back into the wiki as new pages. A comparison you asked for, an analysis, a connection you discovered — these are valuable and shouldn't disappear into chat history."\n\nThis way your explorations compound in the knowledge base just like ingested sources do.\n\n## Related\n- [[LLM Wiki Pattern]]\n- [[Ingest Workflow]]`,
      links: ['llm-wiki-pattern', 'ingest-workflow'],
      sources: ['karpathy-gist'],
      createdAt: '2026-04-03T12:00:00Z',
      updatedAt: '2026-04-03T12:00:00Z',
      tags: ['operation', 'query', 'workflow'],
    },
    {
      id: 'use-cases',
      title: 'Use Cases',
      category: 'analysis',
      content: `# LLM Wiki Use Cases\n\n## Personal\nTrack goals, health, psychology, self-improvement. File journal entries, articles, podcast notes into a structured picture of yourself.\n\n## Research\nGo deep on a topic over weeks/months. Read papers, articles, reports. Build a comprehensive wiki with an evolving thesis.\n\n## Reading a Book\nFile each chapter as you go. Build pages for characters, themes, plot threads. By the end you have a rich companion wiki.\n\n> Think of fan wikis like Tolkien Gateway — thousands of interlinked pages. You could build something like that personally.\n\n## Business/Team\nInternal wiki maintained by LLMs, fed by Slack threads, meeting transcripts, project documents, customer calls.\n\n## Other\n- Competitive analysis\n- Due diligence\n- Trip planning\n- Course notes\n- Hobby deep-dives\n\n## Related\n- [[LLM Wiki Pattern]]\n- [[Ingest Workflow]]`,
      links: ['llm-wiki-pattern', 'ingest-workflow'],
      sources: ['karpathy-gist'],
      createdAt: '2026-04-04T08:00:00Z',
      updatedAt: '2026-04-04T08:00:00Z',
      tags: ['use-cases', 'applications'],
    },
  ],
  sources: [
    {
      id: 'karpathy-gist',
      title: 'Karpathy LLM Wiki Gist',
      type: 'article',
      content: 'Andrej Karpathy\'s original gist describing the LLM Wiki pattern for building personal knowledge bases using LLMs.',
      addedAt: '2026-04-02T08:00:00Z',
      status: 'ingested',
    },
    {
      id: 'as-we-may-think',
      title: 'As We May Think (1945) — Vannevar Bush',
      type: 'article',
      content: 'The seminal essay describing the Memex concept — a precursor to hypertext and the LLM Wiki pattern.',
      addedAt: '2026-04-02T08:30:00Z',
      status: 'ingested',
    },
    {
      id: 'obsidian-docs',
      title: 'Obsidian Documentation',
      type: 'article',
      content: 'Documentation for Obsidian note-taking app, relevant for wiki viewing and integration.',
      addedAt: '2026-04-03T08:00:00Z',
      status: 'ingested',
    },
    {
      id: 'finance-bench-eval',
      title: 'FinanceBench Evaluation Results',
      type: 'pdf',
      content: 'Benchmark comparing LLM Wiki vs RAG approaches on financial document QA tasks.',
      addedAt: '2026-04-04T07:00:00Z',
      status: 'ingested',
    },
    {
      id: 'second-brain-book',
      title: 'Building a Second Brain — Tiago Forte',
      type: 'pdf',
      content: 'Book about personal knowledge management methodology (CODE: Capture, Organize, Distill, Express).',
      addedAt: '2026-04-04T12:00:00Z',
      status: 'pending',
    },
  ],
  logs: [
    { id: '1', date: '2026-04-04T14:30:00Z', type: 'lint', title: 'Wiki health check', details: 'Found 3 issues: 1 contradiction, 1 orphan page, 1 stale claim' },
    { id: '2', date: '2026-04-04T12:00:00Z', type: 'ingest', title: 'Building a Second Brain — Tiago Forte', details: 'Created 4 new pages, updated 6 existing pages' },
    { id: '3', date: '2026-04-04T09:00:00Z', type: 'query', title: 'Compare RAG vs Wiki approaches', details: 'Answered from 4 pages, filed as new analysis page' },
    { id: '4', date: '2026-04-03T15:00:00Z', type: 'update', title: 'Updated Memex page', details: 'Added connection to Vannevar Bush entity page' },
    { id: '5', date: '2026-04-03T10:00:00Z', type: 'ingest', title: 'Obsidian Documentation', details: 'Created 2 new pages, updated 3 existing pages' },
    { id: '6', date: '2026-04-02T11:30:00Z', type: 'ingest', title: 'As We May Think (1945)', details: 'Created 3 new pages, updated 2 existing pages' },
    { id: '7', date: '2026-04-02T09:00:00Z', type: 'ingest', title: 'Karpathy LLM Wiki Gist', details: 'Created 5 new pages, updated 1 existing page' },
  ],
  queries: [
    {
      question: 'What is the main difference between RAG and LLM Wiki?',
      answer: 'The key difference is that RAG retrieves from raw documents at query time (re-deriving knowledge each time), while LLM Wiki compiles knowledge once into a persistent wiki that is kept current. The wiki has cross-references already built, contradictions already flagged, and synthesis already reflecting everything you\'ve read.',
      citations: ['rag-vs-wiki', 'llm-wiki-pattern', 'knowledge-compilation'],
      timestamp: '2026-04-04T09:00:00Z',
    },
    {
      question: 'Who proposed the Memex concept?',
      answer: 'Vannevar Bush proposed the Memex in his 1945 essay "As We May Think." It was a vision for a personal, curated knowledge store with associative trails between documents — remarkably similar to the modern LLM Wiki pattern, except Bush couldn\'t solve the maintenance problem that LLMs now handle.',
      citations: ['memex', 'vannevar-bush'],
      timestamp: '2026-04-03T16:00:00Z',
    },
  ],
};

export function loadData(): StoreData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load data:', e);
  }
  return defaultData;
}

export function saveData(data: StoreData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save data:', e);
  }
}

export function resetData(): StoreData {
  localStorage.removeItem(STORAGE_KEY);
  return defaultData;
}

export const lintIssues: LintIssue[] = [
  {
    id: 'lint-1',
    type: 'contradiction',
    severity: 'error',
    title: 'Contradiction: Transformer efficiency',
    description: '"Knowledge Compilation" page cites 95% efficiency, but "FinanceBench Evaluation" source reports 87% from a newer benchmark.',
    pages: ['knowledge-compilation', 'rag-vs-wiki'],
  },
  {
    id: 'lint-2',
    type: 'orphan',
    severity: 'warning',
    title: 'Orphan page: "Use Cases"',
    description: 'This page has no inbound links from other wiki pages. Consider linking from Overview or LLM Wiki Pattern.',
    pages: ['use-cases'],
  },
  {
    id: 'lint-3',
    type: 'stale',
    severity: 'warning',
    title: 'Stale claim in Query Operation',
    description: 'References "GPT-4" benchmarks that may be outdated. Newer sources mention GPT-4o and Claude 3.5.',
    pages: ['query-operation'],
  },
  {
    id: 'lint-4',
    type: 'missing',
    severity: 'info',
    title: 'Missing page: "Flash Attention"',
    description: 'Mentioned in 3 pages but has no dedicated wiki page. Consider creating one.',
    pages: ['llm-wiki-pattern', 'rag-vs-wiki', 'knowledge-compilation'],
  },
  {
    id: 'lint-5',
    type: 'duplicate',
    severity: 'warning',
    title: 'Near-duplicate concepts',
    description: '"Knowledge Compilation" and "Ingest Workflow" overlap significantly in describing the compilation process.',
    pages: ['knowledge-compilation', 'ingest-workflow'],
  },
];
