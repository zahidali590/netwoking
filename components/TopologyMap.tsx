
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export const TopologyMap: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 400;

    const nodes = [
      { id: 'Core Router', group: 1 },
      { id: 'Switch A', group: 2 },
      { id: 'Switch B', group: 2 },
      { id: 'User 1', group: 3 },
      { id: 'User 2', group: 3 },
      { id: 'Server 1', group: 4 },
      { id: 'Database', group: 4 },
    ];

    const links = [
      { source: 'Core Router', target: 'Switch A' },
      { source: 'Core Router', target: 'Switch B' },
      { source: 'Switch A', target: 'User 1' },
      { source: 'Switch A', target: 'User 2' },
      { source: 'Switch B', target: 'Server 1' },
      { source: 'Server 1', target: 'Database' },
    ];

    const svg = d3.select(svgRef.current)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', '100%')
      .attr('height', '100%');

    svg.selectAll('*').remove();

    const simulation = d3.forceSimulation(nodes as any)
      .force('link', d3.forceLink(links).id((d: any) => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg.append('g')
      .selectAll('line')
      .data(links)
      .enter().append('line')
      .attr('stroke', '#334155')
      .attr('stroke-width', 2)
      .attr('class', 'animate-flow');

    const node = svg.append('g')
      .selectAll('g')
      .data(nodes)
      .enter().append('g')
      .call(d3.drag<any, any>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended) as any
      );

    node.append('circle')
      .attr('r', 12)
      .attr('fill', (d: any) => {
        if (d.group === 1) return '#ef4444';
        if (d.group === 2) return '#3b82f6';
        if (d.group === 3) return '#10b981';
        return '#f59e0b';
      });

    node.append('text')
      .text((d: any) => d.id)
      .attr('x', 15)
      .attr('y', 5)
      .attr('fill', '#94a3b8')
      .attr('font-size', '12px')
      .attr('font-weight', 'bold');

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      node
        .attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }
  }, []);

  return (
    <div className="w-full h-[500px] glass rounded-3xl p-6 relative overflow-hidden">
      <div className="absolute top-6 left-6 z-10">
        <h3 className="text-xl font-bold text-white">Network Topology</h3>
        <p className="text-sm text-slate-400">Interactive live graph. Drag nodes to explore connections.</p>
      </div>
      <div className="absolute bottom-6 right-6 flex gap-4 text-xs">
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-red-500" /> Router</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-blue-500" /> Switch</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-green-500" /> End User</div>
      </div>
      <svg ref={svgRef} className="cursor-move" />
    </div>
  );
};
