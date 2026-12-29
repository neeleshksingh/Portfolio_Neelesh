"use client";
import { Handle, Position, ReactFlow, type Edge, type Node, type NodeProps } from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import { useMemo } from "react";
import { schemaLinks, schemaTables, type SchemaTable } from "@/data/case-studies/ecommerce";

type TableNode = Node<{ table: SchemaTable; active: boolean; near: boolean; onSelect: (id: string) => void }, "table">;
const W = 200, H = 92, GX = 60, GY = 84;

function TableCard({ data: { table, active, near, onSelect } }: NodeProps<TableNode>) {
  return (
    <>
      {(["Left", "Right", "Top", "Bottom"] as const).map((p) => (
        <span key={p}><Handle id={`t${p}`} type="target" position={Position[p]} isConnectable={false} /><Handle id={`s${p}`} type="source" position={Position[p]} isConnectable={false} /></span>
      ))}
      <button type="button" aria-pressed={active} onClick={() => onSelect(table.id)} style={{ width: W, height: H }}
        className={`nodrag nopan overflow-hidden rounded-[0.6rem] border text-left transition-colors duration-300 ${active ? "border-ink bg-ink text-bg" : near ? "border-[var(--mark-gold)] bg-gold-soft" : "border-line-strong bg-surface hover:border-ink"}`}>
        <span className="block px-3.5 pt-2.5 font-mono text-[0.875rem] font-semibold">{table.name}</span>
        <span className={`mt-1 block px-3.5 text-sm ${active ? "opacity-80" : "text-muted"}`}>{table.rows} rows<br />{table.columns.length} columns</span>
      </button>
    </>
  );
}
const nodeTypes = { table: TableCard };
const at = new Map(schemaTables.map((t) => [t.id, t]));

export default function SchemaCanvas({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const nodes = useMemo<TableNode[]>(() => {
    const near = new Set(schemaLinks.filter((l) => l.includes(selected)).flat());
    return schemaTables.map((t) => ({ id: t.id, type: "table", position: { x: t.col * (W + GX), y: t.row * (H + GY) }, width: W, height: H, focusable: false, style: { pointerEvents: "all" }, data: { table: t, active: t.id === selected, near: near.has(t.id), onSelect } }));
  }, [selected, onSelect]);
  const edges = useMemo<Edge[]>(() => schemaLinks.map(([p, c]) => {
    const a = at.get(p)!, b = at.get(c)!;
    const flat = a.row === b.row;
    const [from, to] = flat ? (a.col < b.col ? ["Right", "Left"] : ["Left", "Right"]) : a.row < b.row ? ["Bottom", "Top"] : ["Top", "Bottom"];
    const on = p === selected || c === selected;
    return { id: `${p}-${c}`, source: p, target: c, sourceHandle: `s${from}`, targetHandle: `t${to}`, type: "smoothstep", focusable: false, className: on ? "flow-edge" : undefined, style: { stroke: on ? "var(--mark-gold)" : "var(--line-strong)", strokeWidth: on ? 2.5 : 1.25 } };
  }), [selected]);
  return (
    <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView fitViewOptions={{ padding: { top: "2px", left: "2px", right: "2px", bottom: "26px" } }} minZoom={0.3} maxZoom={1.1}
      nodesDraggable={false} nodesConnectable={false} elementsSelectable={false} nodesFocusable={false} edgesFocusable={false} panOnDrag={false} zoomOnScroll={false} zoomOnPinch={false} zoomOnDoubleClick={false} preventScrolling={false}
      attributionPosition="bottom-left" aria-label="Relationships between the nine Olist tables" />
  );
}
