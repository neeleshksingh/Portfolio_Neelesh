import { Badge, Box, Cylinder, Layers, Line, Pipe, Stage, Table, type P3 } from "./iso";

/** Original artwork. It illustrates each architecture and is not a screenshot of anything. */

/** Source, then Bronze, Silver and Gold as rising terraces. */
export function LakehouseCover() {
  const w = 4.25, half = w / 2;
  const bronze: P3 = [-2.85, 2.85, 0], silver: P3 = [1.65, -1.65, 0.75], gold: P3 = [6.2, -6.2, 1.5];
  const corner = ([x, y, z]: P3): P3 => [x - half, y - half, z];
  const top = 0.88;
  const b = corner(bronze), s = corner(silver), g = corner(gold);
  const rough: [number, number, number][] = [[0.5, 0.6, 0.7], [1.9, 0.3, 0.45], [3.3, 0.7, 0.6], [0.9, 1.9, 0.4], [2.3, 1.7, 0.8], [3.6, 2.2, 0.4], [0.4, 3.2, 0.6], [1.7, 3.1, 0.5], [3, 3.3, 0.7]];
  const star: P3[] = [[0.35, 0.35, 0], [3.35, 0.35, 0], [0.35, 3.35, 0], [3.35, 3.35, 0]];
  const mid: P3 = [g[0] + half, g[1] + half, g[2] + top];
  return (
    <Stage id="lake" shift={[0, 58]} tint="var(--cover-warm)" label="Illustration: a database feeds rough Bronze blocks, which become aligned Silver tiles and then a Gold star schema">
      <Pipe via={[[-7, 7, 0.7], [bronze[0] - 1, bronze[1] + 1, 0.7]]} />
      <Cylinder p={[-7.1, 7.1, 0]} r={1.25} h={2.3} t="blue" />
      <Pipe via={[[bronze[0] + 1, bronze[1] - 1, 0.6], [silver[0] - 1, silver[1] + 1, 1]]} />
      <Pipe via={[[silver[0] + 1, silver[1] - 1, 1.35], [gold[0] - 1, gold[1] + 1, 1.8]]} c="var(--steel-lo)" />
      <g className="cover-lift">
        <Layers p={b} w={w} t="copper" />
        {rough.map(([x, y, k], i) => <Box key={i} p={[b[0] + x, b[1] + y, top]} s={[k, k * (i % 2 ? 0.8 : 1.1), k * (0.6 + (i % 3) * 0.3)]} t="copper" />)}
      </g>
      <g className="cover-lift [transition-delay:60ms]">
        <Layers p={s} w={w} t="steel" />
        {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => (r === 3 && c === 1 ? null : <Box key={`${r}${c}`} p={[s[0] + 0.42 + c * 0.98, s[1] + 0.42 + r * 0.98, s[2] + top]} s={[0.72, 0.72, 0.34]} t="steel" />)))}
      </g>
      <g className="cover-lift [transition-delay:120ms]">
        <Layers p={g} w={w} t="brass" />
        {star.map(([x, y], i) => <Line key={i} via={[mid, [g[0] + x + 0.4, g[1] + y + 0.4, g[2] + top]]} c="var(--brass-lo)" w={4} />)}
        <Box p={[g[0] + 0.35, g[1] + 0.35, g[2] + top]} s={[0.8, 0.8, 0.7]} t="brass" />
        <Box p={[g[0] + 3.35, g[1] + 0.35, g[2] + top]} s={[0.8, 0.8, 0.7]} t="brass" />
        <Box p={[g[0] + half - 0.7, g[1] + half - 0.7, g[2] + top]} s={[1.4, 1.4, 1.5]} t="brass" />
        <Box p={[g[0] + 0.35, g[1] + 3.35, g[2] + top]} s={[0.8, 0.8, 0.7]} t="brass" />
        <Box p={[g[0] + 3.35, g[1] + 3.35, g[2] + top]} s={[0.8, 0.8, 0.7]} t="brass" />
      </g>
      {/* The platform underneath: supporting parts, not steps in the flow */}
      {([[5.2, 1.6, "azure"], [7.6, -0.8, "unitycatalog"], [10, -3.2, "terraform"]] as const).map(([x, y, logo]) => (
        <g key={logo}>
          <Line via={[[x, y, 0], [x - 2.4, y - 2.4, 0]]} dashed w={3.5} />
          <Box p={[x - 0.8, y - 0.8, 0]} s={[1.6, 1.6, 0.22]} t="plate" />
          <Badge p={[x, y, 0.22]} logo={logo} lift={18} size={56} />
        </g>
      ))}
      {/* Rows that fail the rules leave Silver for their own tray */}
      <Pipe via={[[silver[0] + 1.9, silver[1] + 2.25, 0.95], [silver[0] + 1.9, silver[1] + 5.2, 0.3]]} c="var(--rust-mid)" w={13} />
      <Box p={[silver[0] + 1, silver[1] + 4.4, 0]} s={[1.9, 1.9, 0.18]} t="rust" />
      <Box p={[silver[0] + 1.3, silver[1] + 4.8, 0.18]} s={[0.5, 0.5, 0.4]} t="rust" />
      <Box p={[silver[0] + 2.1, silver[1] + 5.3, 0.18]} s={[0.42, 0.42, 0.55]} t="rust" />
      <Badge p={[-7.1, 7.1, 2.1]} logo="postgresql" lift={48} />
      <Badge p={[bronze[0] - 0.6, bronze[1] - 0.6, 1.5]} logo="delta" lift={92} />
      <Badge p={[silver[0] - 0.4, silver[1] - 0.4, 1.95]} logo="spark" lift={92} />
      <Badge p={[mid[0], mid[1], mid[2] + 1.5]} logo="databricks" lift={56} />
    </Stage>
  );
}

/** Database log, three Kafka lanes, object storage, warehouse, marts. */
export function StreamingCover() {
  const lanes = [-2.4, -0.8, 0.8];
  return (
    <Stage id="cdc" shift={[-48, 10]} tint="var(--cover-cool)" label="Illustration: changes leave a database, travel along three Kafka lanes into object storage, then a warehouse and gold data marts">
      <Pipe via={[[-7.2, 4.6, 0.8], [-7.2, -0.1, 0.8], [-5, -0.1, 0.8]]} />
      <Cylinder p={[-7.2, 5.2, 0]} r={1.45} h={2.7} t="blue" />
      <g className="cover-lift">
        {lanes.map((y, i) => (
          <g key={y}>
            <Box p={[-5, y, 0.25]} s={[7.6, 1.15, 0.3]} t="plate" />
            {[0, 1, 2, 3, 4].map((k) => <Box key={k} p={[-4.6 + k * 1.45 + i * 0.35, y + 0.28, 0.55]} s={[0.62, 0.58, 0.5]} t="copper" />)}
          </g>
        ))}
      </g>
      <Pipe via={[[2.6, -0.1, 0.5], [4, -0.1, 0.5], [4, -3, 0.5]]} />
      <g className="cover-lift [transition-delay:60ms]">
        {[[2.7, -5.6, 0], [4, -5.6, 0], [2.7, -4.3, 0], [4, -4.3, 0], [2.7, -5.6, 1.08], [4, -5.6, 1.08], [2.7, -4.3, 1.08]].map(([x, y, z], i) => <Box key={i} p={[x, y, z]} s={[1.15, 1.15, 1]} t="copper" />)}
      </g>
      <Pipe via={[[5.2, -4.2, 0.5], [9.4, -4.2, 0.5]]} c="var(--steel-lo)" />
      <g className="cover-lift [transition-delay:120ms]">
        {[0, 1, 2, 3].map((i) => <Box key={i} p={[9, -5.7, i * 0.72]} s={[2.9, 2.9, 0.55]} t="blue" />)}
      </g>
      <Pipe via={[[10.2, -2.8, 0.5], [10.2, 0.6, 0.5]]} c="var(--brass-lo)" />
      <g className="cover-lift [transition-delay:180ms]">
        <Box p={[8, 0.4, 0]} s={[3.6, 2.1, 0.22]} t="plate" />
        {[0.7, 1.2, 1, 1.9].map((h, i) => <Box key={i} p={[8.35 + i * 0.8, 1, 0.22]} s={[0.55, 0.95, h]} t="brass" />)}
      </g>
      <Badge p={[-7.2, 5.2, 2.5]} logo="postgresql" lift={46} />
      <Badge p={[-7.2, -0.1, 0.9]} logo="debezium" lift={62} />
      <Badge p={[-1.2, -1.8, 1]} logo="kafka" lift={104} />
      <Badge p={[4.1, -4.9, 2.1]} logo="minio" lift={58} />
      <Badge p={[10.45, -4.25, 2.8]} logo="snowflake" lift={46} />
      <Line via={[[4.8, 2.6, 0], [4.8, -3.4, 0]]} dashed w={3.5} />
      <Box p={[4, 1.8, 0]} s={[1.6, 1.6, 0.22]} t="plate" />
      <Badge p={[4.8, 2.6, 0.22]} logo="airflow" lift={18} size={56} />
      <Badge p={[8.6, 1.5, 0.95]} logo="dbt" lift={34} size={56} />
    </Stage>
  );
}

/** Files enter a checkpoint; good rows go to country tables, bad rows to a tray. */
export function QualityCover() {
  return (
    <Stage id="dq" shift={[-40, -6]} tint="var(--cover-warm)" label="Illustration: files pass along a belt through a checkpoint; valid records reach separate country tables and invalid ones go to a quarantine tray">
      <g className="cover-lift">
        {[0, 1, 2].map((i) => <Table key={i} p={[-9.6, 1.9, i * 1.25]} s={[3.3, 3.5]} t={(["steel", "blue", "copper"] as const)[i]} />)}
      </g>
      <Box p={[-6.6, -0.8, 0]} s={[18, 1.8, 0.45]} t="plate" />
      <Line via={[[-6.4, -0.5, 0.45], [11.2, -0.5, 0.45]]} />
      <Line via={[[-6.4, 0.7, 0.45], [11.2, 0.7, 0.45]]} />
      {[[-6.1, 0.7, 0.2], [-4.9, 0.5, -0.15], [-3.8, 0.8, 0.1], [-2.5, 0.55, 0]].map(([x, k, o], i) => <Box key={i} p={[x, -0.25 + o, 0.45]} s={[k, k, k * (i % 2 ? 1.3 : 0.8)]} t={i === 1 ? "rust" : "copper"} />)}
      {/* Checkpoint */}
      <g className="cover-lift [transition-delay:60ms]">
        <Box p={[-1, -1.7, 0]} s={[1.5, 0.75, 3]} t="steel" />
        <Box p={[-0.6, -0.1, 0.45]} s={[0.7, 0.7, 0.7]} t="copper" />
        <Box p={[-1, 1.15, 0]} s={[1.5, 0.75, 3]} t="steel" />
        <Box p={[-1.15, -1.85, 3]} s={[1.8, 3.9, 0.6]} t="steel" />
      </g>
      {[1.4, 2.6, 3.8, 5.6, 7.2, 9.4].map((x) => <Box key={x} p={[x, -0.2, 0.45]} s={[0.62, 0.62, 0.62]} t="brass" />)}
      {/* Country tables */}
      <g className="cover-lift [transition-delay:120ms]">
        {[0, 1, 2].map((i) => {
          const x = 3 + i * 2.95, y = -5.4;
          return <g key={i}><Pipe via={[[x + 1.1, y + 2.2, 0.3], [x + 1.1, -0.8, 0.3]]} c="var(--brass-lo)" w={12} /><Layers p={[x, y, 0]} w={2.3} n={2} t="brass" />{[[0.3, 0.3], [1.3, 0.3], [0.3, 1.3], [1.3, 1.3]].slice(0, 4 - i).map(([a, b]) => <Box key={`${a}${b}`} p={[x + a, y + b, 0.54]} s={[0.65, 0.65, 0.5]} t="brass" />)}</g>;
        })}
      </g>
      {/* Quarantine */}
      <Pipe via={[[-0.3, 1.9, 0.8], [-0.3, 4.6, 0.3]]} c="var(--rust-mid)" w={14} />
      <g className="cover-lift [transition-delay:180ms]">
        <Box p={[-1.7, 4.4, 0]} s={[3, 2.5, 0.25]} t="rust" />
        {[[-1.4, 4.7, 0.6], [-0.3, 5, 0.45], [0.5, 4.7, 0.55], [-1, 5.8, 0.5], [0.2, 6, 0.65]].map(([x, y, k], i) => <Box key={i} p={[x, y, 0.25]} s={[k, k, k * (i % 2 ? 1.2 : 0.7)]} t="rust" />)}
      </g>
      <Badge p={[-0.2, 0.1, 3.6]} logo="python" lift={44} />
      <Badge p={[7.1, -4.3, 1.05]} logo="snowflake" lift={70} />
    </Stage>
  );
}

/** Related tables on the floor, with the sales questions rising out of them. */
export function RetailCover() {
  const tops: P3[] = [0.9, 1.5, 1.3, 2.4, 2, 3.4].map((h, i) => [-2.15 + i * 0.85, -1.3 - 0.35, 0.28 + h]);
  return (
    <Stage id="retail" shift={[0, 34]} tint="var(--cover-cool)" label="Illustration: related database tables on a grid, with gold columns and a trend line rising from the central orders table">
      {([[[-5.4, 4.6], [-5.4, 0], [-2.6, 0]], [[5, 5.4], [5, 0], [2.6, 0]], [[0.4, 2.6], [0.4, 5.2]], [[-6.4, -4.9], [0, -4.9], [0, -2.6]], [[7.4, -4.4], [3, -4.4], [3, -1.4], [2.6, -1.4]]] as [number, number][][]).map((v, i) => (
        <Line key={i} via={v.map(([x, y]): P3 => [x, y, 0])} w={4} c="var(--steel-mid)" />
      ))}
      <g className="cover-lift"><Table p={[-9, -6.4, 0]} s={[3.2, 3]} t="steel" rows={3} /></g>
      <g className="cover-lift [transition-delay:60ms]"><Table p={[7, -6, 0]} s={[3.2, 3.2]} t="copper" rows={3} /></g>
      <g className="cover-lift [transition-delay:60ms]"><Table p={[-7.2, 3.8, 0]} s={[3.4, 3.4]} t="copper" /></g>
      <g>
        <Table p={[-2.9, -2.9, 0]} s={[5.8, 5.8]} t="blue" rows={5} />
        {tops.map(([x, y, z], i) => <Box key={i} p={[x, y, 0.28]} s={[0.6, 0.9, z - 0.28]} t="brass" />)}
        <Line via={tops.map(([x, y, z]): P3 => [x + 0.3, y + 0.45, z + 0.85])} w={5} c="var(--blue-mid)" />
        {tops.map((p) => { const q: P3 = [p[0] + 0.22, p[1] + 0.37, p[2] + 0.77]; return <Box key={p[0]} p={q} s={[0.16, 0.16, 0.16]} t="blue" />; })}
      </g>
      <g className="cover-lift [transition-delay:120ms]"><Table p={[-1, 4.8, 0]} s={[3, 3]} t="steel" rows={3} /></g>
      <g className="cover-lift [transition-delay:120ms]"><Table p={[3.8, 4.4, 0]} s={[3.2, 3.2]} t="steel" rows={3} /></g>
      <Badge p={[-7.4, -5, 0.3]} logo="postgresql" lift={22} />
      <Badge p={[8.6, -4.4, 0.3]} logo="pandas" lift={36} />
    </Stage>
  );
}
