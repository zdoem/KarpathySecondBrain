import { useEffect, useRef, useState } from 'react';
import { WikiPage } from '../types';
import { GitBranch, ZoomIn, ZoomOut } from 'lucide-react';

interface GraphViewProps {
  pages: WikiPage[];
  onPageSelect: (page: WikiPage) => void;
}

interface Node {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  category: string;
  radius: number;
}

interface Edge {
  source: string;
  target: string;
}

const categoryColors: Record<string, string> = {
  source: '#a78bfa',
  entity: '#22d3ee',
  concept: '#34d399',
  analysis: '#fbbf24',
  overview: '#9ca3af',
};

export default function GraphView({ pages, onPageSelect }: GraphViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const edgesRef = useRef<Edge[]>([]);
  const animRef = useRef<number>(0);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const offsetStart = useRef({ x: 0, y: 0 });

  // Initialize nodes and edges
  useEffect(() => {
    const nodes: Node[] = pages.map((page, i) => {
      const angle = (i / pages.length) * Math.PI * 2;
      const radius = 150 + Math.random() * 100;
      return {
        id: page.id,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
        label: page.title.length > 20 ? page.title.slice(0, 18) + '...' : page.title,
        category: page.category,
        radius: Math.max(8, Math.min(20, 6 + page.links.length * 2)),
      };
    });

    const edges: Edge[] = [];
    pages.forEach(page => {
      page.links.forEach(linkId => {
        if (pages.find(p => p.id === linkId)) {
          edges.push({ source: page.id, target: linkId });
        }
      });
    });

    nodesRef.current = nodes;
    edgesRef.current = edges;
  }, [pages]);

  // Handle resize
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Force simulation + render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const simulate = () => {
      const nodes = nodesRef.current;
      const edges = edgesRef.current;

      // Force simulation
      const repulsion = 3000;
      const attraction = 0.005;
      const damping = 0.9;
      const centerForce = 0.01;

      // Repulsion between all nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const force = repulsion / (dist * dist);
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          nodes[i].vx -= fx;
          nodes[i].vy -= fy;
          nodes[j].vx += fx;
          nodes[j].vy += fy;
        }
      }

      // Attraction along edges
      for (const edge of edges) {
        const source = nodes.find(n => n.id === edge.source);
        const target = nodes.find(n => n.id === edge.target);
        if (!source || !target) continue;
        const dx = target.x - source.x;
        const dy = target.y - source.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const force = dist * attraction;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        source.vx += fx;
        source.vy += fy;
        target.vx -= fx;
        target.vy -= fy;
      }

      // Center force
      for (const node of nodes) {
        node.vx -= node.x * centerForce;
        node.vy -= node.y * centerForce;
      }

      // Apply velocity
      for (const node of nodes) {
        node.vx *= damping;
        node.vy *= damping;
        node.x += node.vx;
        node.y += node.vy;
      }

      // Render
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(canvas.width / 2 + offset.x, canvas.height / 2 + offset.y);
      ctx.scale(zoom, zoom);

      // Draw edges
      for (const edge of edges) {
        const source = nodes.find(n => n.id === edge.source);
        const target = nodes.find(n => n.id === edge.target);
        if (!source || !target) continue;
        
        const isHighlighted = hoveredNode === edge.source || hoveredNode === edge.target;
        ctx.beginPath();
        ctx.moveTo(source.x, source.y);
        ctx.lineTo(target.x, target.y);
        ctx.strokeStyle = isHighlighted ? 'rgba(167, 139, 250, 0.6)' : 'rgba(75, 85, 99, 0.3)';
        ctx.lineWidth = isHighlighted ? 2 : 1;
        ctx.stroke();
      }

      // Draw nodes
      for (const node of nodes) {
        const isHovered = hoveredNode === node.id;
        const isConnected = hoveredNode && edges.some(
          e => (e.source === hoveredNode && e.target === node.id) ||
               (e.target === hoveredNode && e.source === node.id)
        );
        const color = categoryColors[node.category] || '#9ca3af';

        // Node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + (isHovered ? 3 : 0), 0, Math.PI * 2);
        ctx.fillStyle = isHovered || isConnected ? color : color + '99';
        ctx.fill();

        if (isHovered) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Label
        if (zoom > 0.6 || isHovered || isConnected) {
          ctx.font = `${isHovered ? 'bold ' : ''}${isHovered ? 12 : 10}px system-ui`;
          ctx.fillStyle = isHovered || isConnected ? '#ffffff' : '#9ca3af';
          ctx.textAlign = 'center';
          ctx.fillText(node.label, node.x, node.y + node.radius + 14);
        }
      }

      ctx.restore();
      animRef.current = requestAnimationFrame(simulate);
    };

    simulate();
    return () => cancelAnimationFrame(animRef.current);
  }, [hoveredNode, zoom, offset, dimensions]);

  // Mouse handlers
  const handleMouseMove = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (isDragging.current) {
      setOffset({
        x: offsetStart.current.x + (e.clientX - dragStart.current.x),
        y: offsetStart.current.y + (e.clientY - dragStart.current.y),
      });
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left - canvas.width / 2 - offset.x) / zoom;
    const mouseY = (e.clientY - rect.top - canvas.height / 2 - offset.y) / zoom;

    let found: string | null = null;
    for (const node of nodesRef.current) {
      const dx = mouseX - node.x;
      const dy = mouseY - node.y;
      if (Math.sqrt(dx * dx + dy * dy) < node.radius + 5) {
        found = node.id;
        break;
      }
    }
    setHoveredNode(found);
    canvas.style.cursor = found ? 'pointer' : isDragging.current ? 'grabbing' : 'grab';
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (hoveredNode) {
      const page = pages.find(p => p.id === hoveredNode);
      if (page) onPageSelect(page);
      return;
    }
    isDragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    offsetStart.current = { ...offset };
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom(z => Math.max(0.3, Math.min(3, z * delta)));
  };

  return (
    <div className="p-6 lg:p-8 h-full flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <GitBranch size={28} className="text-violet-400" />
          Knowledge Graph
        </h1>
        <p className="text-gray-400">
          Visualize connections between your wiki pages. Click a node to view the page.
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => setZoom(z => Math.min(3, z * 1.2))}
          className="p-2 bg-gray-900 border border-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
        >
          <ZoomIn size={16} />
        </button>
        <button
          onClick={() => setZoom(z => Math.max(0.3, z * 0.8))}
          className="p-2 bg-gray-900 border border-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
        >
          <ZoomOut size={16} />
        </button>
        <button
          onClick={() => { setZoom(1); setOffset({ x: 0, y: 0 }); }}
          className="px-3 py-2 bg-gray-900 border border-gray-800 rounded-lg text-gray-400 hover:text-white text-sm transition-colors"
        >
          Reset View
        </button>
        <div className="flex items-center gap-3 ml-auto">
          {Object.entries(categoryColors).map(([cat, color]) => (
            <div key={cat} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-xs text-gray-500 capitalize">{cat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Graph Canvas */}
      <div
        ref={containerRef}
        className="flex-1 bg-gray-900 border border-gray-800 rounded-xl overflow-hidden relative"
      >
        <canvas
          ref={canvasRef}
          width={dimensions.width}
          height={dimensions.height}
          onMouseMove={handleMouseMove}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
          className="w-full h-full"
        />
        {hoveredNode && (
          <div className="absolute bottom-4 left-4 bg-gray-800/90 border border-gray-700 rounded-lg px-3 py-2 backdrop-blur-sm">
            <p className="text-sm text-white font-medium">
              {pages.find(p => p.id === hoveredNode)?.title}
            </p>
            <p className="text-xs text-gray-400 capitalize">
              {pages.find(p => p.id === hoveredNode)?.category} · Click to view
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
