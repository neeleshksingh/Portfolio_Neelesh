export type Shot = { src: string; width: number; height: number; alt: string; caption: string };

export type Block =
  | { kind: "text"; body: string[] }
  | { kind: "points"; items: { title: string; body: string }[] }
  | { kind: "decisions"; items: { title: string; why: string; cost: string }[] }
  | { kind: "stats"; items: { value: string; label: string; note?: string }[] }
  | { kind: "flow"; steps: { name: string; detail: string; stage: "source" | "process" | "insight" }[] }
  | { kind: "table"; caption: string; head: string[]; rows: string[][]; numeric?: number[] }
  | { kind: "compare"; before: { title: string; body: string }; after: { title: string; body: string }; note?: string }
  | { kind: "fixes"; items: { symptom: string; cause: string; fix: string }[] }
  /** Failure scenarios with an honest status. `href` points at the test or the written procedure. */
  | { kind: "checks"; items: { failure: string; handling: string; status: "live" | "unit" | "designed" | "gap"; href?: string }[] }
  | { kind: "code"; caption: string; code: string }
  | { kind: "shots"; items: Shot[] }
  | { kind: "visual"; id: "banking-map" | "university-map" | "record-lab" | "schema" | "analysis" };

/** `wide` drops the side heading so a diagram or gallery can use the full width. */
export type Section = { id: string; title: string; wide?: boolean; intro?: string; blocks: Block[] };
