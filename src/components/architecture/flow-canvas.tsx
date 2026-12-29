"use client";
import { getSmoothStepPath, Handle, Position, ReactFlow, type Edge, type EdgeProps, type Node, type NodeProps } from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import { useMemo } from "react";
import { TechLogo } from "@/components/ui/tech-logo";
import type { ArchitectureNode } from "@/data/architecture";

type StepData = { step: ArchitectureNode; index: number; active: boolean; passed: boolean; w: number; onSelect: (id: string) => void };
type StepNode = Node<StepData, "step">;

const H = 128, GY = 64;
const hidden = { opacity: 0 };

function Step({ data }: NodeProps<StepNode>) {
  const n = data.step;
  return (
    <>
      {(["Left", "Right", "Top", "Bottom"] as const).map((p) => (
        <span key={p}>
          <Handle id={`t${p}`} type="target" position={Position[p]} style={hidden} isConnectable={false} />
          <Handle id={`s${p}`} type="source" position={Position[p]} style={hidden} isConnectable={false} />
        </span>
      ))}
      <button
        type="button" aria-pressed={data.active} data-kind={n.kind} onClick={() => data.onSelect(n.id)} style={{ width: data.w, height: H }}
        className={`nodrag nopan group flex flex-col items-center justify-center rounded-xl border bg-surface px-2 text-center transition-[border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-1 hover:shadow-card ${
          data.active ? "-translate-y-1 border-[var(--k)] shadow-card ring-2 ring-[var(--k)]" : data.passed ? "border-[var(--k)]" : "border-line-strong"
        }`}
      >
        <span aria-hidden className="absolute inset-x-5 top-0 h-1 rounded-b bg-[var(--k)]" />
        <TechLogo logo={n.logo} size={34} />
        <span className="mt-2.5 leading-tight font-semibold">{n.name}</span>
        <span className="mt-1 text-sm leading-tight text-muted">{n.role}</span>
      </button>
    </>
  );
}

function PipeEdge({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data }: EdgeProps<Edge<{ done: boolean }>>) {
  const [d] = getSmoothStepPath({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition });
  const done = data?.done;
  return (
    <g fill="none">
      <path d={d} stroke="var(--glass-edge)" strokeWidth="11" />
      <path d={d} stroke="var(--surface)" strokeWidth="8.5" />
      <path d={d} stroke="var(--mark-gold)" strokeWidth="8.5" className="transition-opacity duration-300" opacity={done ? 0.3 : 0} />
      {done && <path d={d} stroke="var(--gold)" strokeWidth="4" strokeLinecap="round" className="beads" />}
    </g>
  );
}
const nodeTypes = { step: Step };
const edgeTypes = { pipe: PipeEdge };

export default function FlowCanvas({ steps, label, perRow, selected, reached, onSelect }: { steps: ArchitectureNode[]; label: string; perRow: number; selected: string; reached: number; onSelect: (id: string) => void }) {
  const W = perRow > 6 ? 142 : 160, GX = perRow > 6 ? 34 : 44;
  const { nodes, edges } = useMemo(() => {
    /** Rows alternate direction, so the path reads as one continuous line. */
    const place = (i: number) => {
      const row = Math.floor(i / perRow), c = i % perRow;
      return { row, x: (row % 2 ? perRow - 1 - c : c) * (W + GX), y: row * (H + GY) };
    };
    const nodes: StepNode[] = steps.map((n, i) => {
      const { x, y } = place(i);
      return { id: n.id, type: "step", position: { x, y }, width: W, height: H, focusable: false, style: { pointerEvents: "all" }, data: { step: n, index: i, w: W, active: n.id === selected, passed: i < reached, onSelect } };
    });
    const edges: Edge[] = steps.slice(1).map((n, i) => {
      const a = place(i), b = place(i + 1);
      const side = a.row !== b.row ? ["Bottom", "Top"] : a.x < b.x ? ["Right", "Left"] : ["Left", "Right"];
      return { id: `${steps[i].id}-${n.id}`, source: steps[i].id, target: n.id, sourceHandle: `s${side[0]}`, targetHandle: `t${side[1]}`, type: "pipe", focusable: false, data: { done: i < reached } };
    });
    return { nodes, edges };
  }, [steps, perRow, selected, reached, onSelect, W, GX]);
  return (
    <ReactFlow
      nodes={nodes} edges={edges} nodeTypes={nodeTypes} edgeTypes={edgeTypes} fitView fitViewOptions={{ padding: { top: "8px", left: "4px", right: "4px", bottom: "8px" } }}
      minZoom={0.3} maxZoom={1.05} proOptions={{ hideAttribution: false }}
      nodesDraggable={false} nodesConnectable={false} elementsSelectable={false} nodesFocusable={false} edgesFocusable={false}
      attributionPosition="bottom-left" panOnDrag={false} zoomOnScroll={false} zoomOnPinch={false} zoomOnDoubleClick={false} preventScrolling={false}
      aria-label={label}
    />
  );
}
