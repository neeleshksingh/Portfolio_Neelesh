"use client";
import { Handle, Position, ReactFlow, type Edge, type Node, type NodeProps } from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import { useMemo } from "react";
import type { ArchitectureNode } from "@/data/architecture";

type StepData = { step: ArchitectureNode; index: number; active: boolean; passed: boolean; onSelect: (i: number) => void };
type StepNode = Node<StepData, "step">;

const PER_ROW = 3;
const W = 184, H = 78, GX = 54, GY = 58;

/** Rows alternate direction, so the path reads as one continuous line. */
const place = (i: number) => {
  const row = Math.floor(i / PER_ROW);
  const c = i % PER_ROW;
  const col = row % 2 ? PER_ROW - 1 - c : c;
  return { row, x: col * (W + GX), y: row * (H + GY) };
};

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
        type="button"
        aria-pressed={data.active}
        onClick={() => data.onSelect(data.index)}
        style={{ width: W, height: H }}
        className={`nodrag nopan flex flex-col justify-center rounded-[0.6rem] border px-4 text-left transition-colors duration-300 ${
          data.active ? "border-ink bg-ink text-bg" : data.passed ? "border-[var(--mark-gold)] bg-surface" : "border-line-strong bg-surface hover:border-ink"
        }`}
      >
        <span className="leading-tight font-semibold">{n.name}</span>
        <span className={`mt-0.5 text-sm leading-tight ${data.active ? "opacity-80" : "text-muted"}`}>{n.role}</span>
      </button>
    </>
  );
}
const nodeTypes = { step: Step };

export default function FlowCanvas({ steps, label, selected, onSelect }: { steps: ArchitectureNode[]; label: string; selected: number; onSelect: (i: number) => void }) {
  const nodes = useMemo<StepNode[]>(
    () =>
      steps.map((n, i) => {
        const { x, y } = place(i);
        return { id: n.id, type: "step", position: { x, y }, width: W, height: H, focusable: false, style: { pointerEvents: "all" }, data: { step: n, index: i, active: i === selected, passed: i < selected, onSelect } };
      }),
    [steps, selected, onSelect],
  );
  const edges = useMemo<Edge[]>(
    () =>
      steps.slice(1).map((n, i) => {
        const a = place(i), b = place(i + 1);
        const side = a.row !== b.row ? ["Bottom", "Top"] : a.x < b.x ? ["Right", "Left"] : ["Left", "Right"];
        const done = i < selected;
        return {
          id: `${steps[i].id}-${n.id}`, source: steps[i].id, target: n.id,
          sourceHandle: `s${side[0]}`, targetHandle: `t${side[1]}`, type: "straight", focusable: false,
          className: done ? "flow-edge" : undefined,
          style: { stroke: done ? "var(--mark-gold)" : "var(--line-strong)", strokeWidth: done ? 2.5 : 1.25, transition: "stroke 0.3s" },
        };
      }),
    [steps, selected],
  );
  return (
    <ReactFlow
      nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView fitViewOptions={{ padding: { top: "2px", left: "2px", right: "2px", bottom: "26px" } }}
      minZoom={0.3} maxZoom={1.15}
      nodesDraggable={false} nodesConnectable={false} elementsSelectable={false} nodesFocusable={false} edgesFocusable={false}
      attributionPosition="bottom-left" panOnDrag={false} zoomOnScroll={false} zoomOnPinch={false} zoomOnDoubleClick={false} preventScrolling={false}
      aria-label={label}
    />
  );
}
