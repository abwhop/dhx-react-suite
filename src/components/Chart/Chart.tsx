import { useEffect } from "react";
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Treemap,
} from "recharts";
import { injectStyles } from "../../styles";
import T from "../../tokens";

const COLORS = ["#0288d1","#43a047","#f57c00","#e53935","#8e24aa","#00838f","#ef6c00","#2e7d32"];

export interface ChartSeries {
  id?:             string;
  value?:          string;      // data field for value / X axis for scatter
  valueY?:         string;      // data field for Y axis (scatter)
  label?:          string;      // legend label
  color?:          string;      // line/stroke color OR field name for per-item color (pie/donut)
  fill?:           string;      // explicit fill override (bar/area)
  strokeWidth?:    number;
  text?:           string;      // field name for display label (pie/donut)
  stroke?:         string;      // border color (pie/donut slices)
  pointColor?:     string;      // point color alias (radar)
  data?:           Record<string, unknown>[];
  tooltipTemplate?:(item: unknown[]) => string;
  direction?:      "asc" | "desc";
}

export interface ChartScales {
  bottom?: { text?: string; title?: string; min?: number; max?: number };
  left?:   { min?: number; max?: number; maxTicks?: number; title?: string };
  radial?: { value?: string; maxTicks?: number };
}

export interface ChartLegend {
  halign?:  "left" | "center" | "right";
  valign?:  "top" | "middle" | "bottom";
  series?:  string[];
  values?:  { id?: string; text?: string; color?: string };
}

export type ChartType = "bar" | "line" | "area" | "pie" | "donut" | "radar" | "scatter" | "treeMap";

export interface ChartProps {
  type?:   ChartType;
  data?:   Record<string, unknown>[];
  series?: ChartSeries[];
  scales?: ChartScales;
  legend?: ChartLegend;
  height?: number | string;
  style?:  React.CSSProperties;
}

/* build nested tree from flat data with { id, parent } refs */
function buildTreemap(
  data: Record<string, unknown>[],
  valueKey: string,
  nameKey: string,
): { name: string; children?: { name: string; value: number }[] }[] {
  const roots    = data.filter(d => !d.parent);
  const children = data.filter(d => !!d.parent);
  return roots.map(root => ({
    name: root[nameKey] as string,
    children: children
      .filter(c => c.parent === root.id)
      .map(c => ({ name: c[nameKey] as string, value: Number(c[valueKey] ?? 0) })),
  }));
}

export function Chart({
  type = "bar", data = [], series = [], scales = {}, legend, height = 280, style,
}: ChartProps) {
  useEffect(injectStyles, []);

  const xKey = scales.bottom?.text || (data[0] && Object.keys(data[0])[0]) || "x";

  const tip = (
    <Tooltip
      contentStyle={{ fontSize: 12, borderRadius: T.r, border: `1px solid ${T.border}` }}
    />
  );
  const leg = legend ? (
    <Legend
      iconSize={10}
      wrapperStyle={{ fontSize: 12 }}
      verticalAlign={legend.valign === "bottom" ? "bottom" : legend.valign === "middle" ? "middle" : "top"}
      align={legend.halign ?? "center"}
    />
  ) : null;
  const grid  = <CartesianGrid strokeDasharray="3 3" stroke={T.border} />;
  const xAxis = (
    <XAxis
      dataKey={xKey}
      tick={{ fontSize: 11, fill: T.textSec }}
      axisLine={{ stroke: T.border }}
      tickLine={false}
      label={scales.bottom?.title
        ? { value: scales.bottom.title, position: "insideBottom", offset: -4, fontSize: 11 }
        : undefined}
    />
  );
  const yAxis = (
    <YAxis
      tick={{ fontSize: 11, fill: T.textSec }}
      axisLine={false}
      tickLine={false}
      domain={[scales.left?.min ?? "auto", scales.left?.max ?? "auto"]}
      tickCount={scales.left?.maxTicks}
      label={scales.left?.title
        ? { value: scales.left.title, angle: -90, position: "insideLeft", fontSize: 11 }
        : undefined}
    />
  );
  const margin = {
    top: 10, right: 20, left: 0,
    bottom: scales.bottom?.title ? 20 : 0,
  };
  const common = { data, margin };

  let chart: React.ReactNode;

  /* ── bar ── */
  if (type === "bar") {
    chart = (
      <BarChart {...common}>
        {grid}{xAxis}{yAxis}{tip}{leg}
        {series.map((s, i) => (
          <Bar
            key={s.id ?? i}
            dataKey={s.value || s.id || ""}
            name={s.label || s.id}
            fill={s.fill || s.color || COLORS[i % COLORS.length]}
            radius={[3, 3, 0, 0]}
          />
        ))}
      </BarChart>
    );

  /* ── line ── */
  } else if (type === "line") {
    chart = (
      <LineChart {...common}>
        {grid}{xAxis}{yAxis}{tip}{leg}
        {series.map((s, i) => {
          const c = s.color || COLORS[i % COLORS.length];
          return (
            <Line
              key={s.id ?? i}
              type="monotone"
              dataKey={s.value || s.id || ""}
              name={s.label || s.id}
              stroke={c}
              strokeWidth={s.strokeWidth ?? 2}
              dot={{ r: 3, fill: c }}
            />
          );
        })}
      </LineChart>
    );

  /* ── area ── */
  } else if (type === "area") {
    chart = (
      <AreaChart {...common}>
        {grid}{xAxis}{yAxis}{tip}{leg}
        {series.map((s, i) => {
          const c = s.color || COLORS[i % COLORS.length];
          return (
            <Area
              key={s.id ?? i}
              type="monotone"
              dataKey={s.value || s.id || ""}
              name={s.label || s.id}
              stroke={c}
              fill={(s.fill || c) + "33"}
              strokeWidth={s.strokeWidth ?? 2}
            />
          );
        })}
      </AreaChart>
    );

  /* ── pie / donut ── */
  } else if (type === "pie" || type === "donut") {
    const s0      = series[0] || {};
    const dataKey = s0.value || "value";
    const nameKey = s0.text  || "name";
    // s0.color may be a field name in the data (per-item color) or undefined/direct color
    const colorField = s0.color && data[0] && s0.color in data[0] ? s0.color : null;
    chart = (
      <PieChart>
        <Pie
          data={data}
          cx="50%" cy="50%"
          outerRadius={type === "donut" ? "70%" : "80%"}
          innerRadius={type === "donut" ? "40%" : 0}
          dataKey={dataKey}
          nameKey={nameKey}
          stroke={s0.stroke || "none"}
          strokeWidth={s0.strokeWidth ?? 0}
          label={({ name, percent }: { name?: string; percent?: number }) =>
            `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`}
          labelLine
          paddingAngle={2}
        >
          {data.map((row, i) => (
            <Cell
              key={i}
              fill={colorField ? (row[colorField] as string) : COLORS[i % COLORS.length]}
            />
          ))}
        </Pie>
        {tip}{leg}
      </PieChart>
    );

  /* ── radar ── */
  } else if (type === "radar") {
    const radarKey = scales.radial?.value || xKey;
    chart = (
      <RadarChart {...common} cx="50%" cy="50%">
        <PolarGrid />
        <PolarAngleAxis dataKey={radarKey} tick={{ fontSize: 11 }} />
        <PolarRadiusAxis tick={{ fontSize: 9, fill: T.textMut }} axisLine={false} />
        {series.map((s, i) => {
          const c = s.color || s.pointColor || COLORS[i % COLORS.length];
          return (
            <Radar
              key={s.id ?? i}
              dataKey={s.value || s.id || ""}
              name={s.label || s.id}
              stroke={c}
              fill={c + "44"}
            />
          );
        })}
        {tip}{leg}
      </RadarChart>
    );

  /* ── scatter ── */
  } else if (type === "scatter") {
    chart = (
      <ScatterChart margin={margin}>
        {grid}
        <XAxis
          type="number"
          dataKey="x"
          name={scales.bottom?.title || "x"}
          tick={{ fontSize: 11, fill: T.textSec }}
          tickLine={false}
          domain={[scales.bottom?.min ?? "auto", scales.bottom?.max ?? "auto"]}
          label={scales.bottom?.title
            ? { value: scales.bottom.title, position: "insideBottom", offset: -4, fontSize: 11 }
            : undefined}
        />
        <YAxis
          type="number"
          dataKey="y"
          name={scales.left?.title || "y"}
          tick={{ fontSize: 11, fill: T.textSec }}
          tickLine={false}
          axisLine={false}
          domain={[scales.left?.min ?? "auto", scales.left?.max ?? "auto"]}
          label={scales.left?.title
            ? { value: scales.left.title, angle: -90, position: "insideLeft", fontSize: 11 }
            : undefined}
        />
        {tip}{leg}
        {series.map((s, i) => {
          const xField = s.value  || "x";
          const yField = s.valueY || "y";
          const pts = (s.data || data).map(row => ({
            x: row[xField],
            y: row[yField],
          })) as never[];
          return (
            <Scatter
              key={s.id ?? i}
              data={pts}
              name={s.label || s.id}
              fill={s.color || COLORS[i % COLORS.length]}
            />
          );
        })}
      </ScatterChart>
    );

  /* ── treeMap ── */
  } else if (type === "treeMap") {
    const s0      = series[0] || {};
    const valKey  = s0.value || "value";
    const nameKey = s0.text  || "name";
    const treeData = buildTreemap(data, valKey, nameKey);
    const borderColor  = s0.stroke      || T.surface;
    const borderWidth  = s0.strokeWidth ?? 2;
    chart = (
      <Treemap
        data={treeData}
        dataKey="value"
        aspectRatio={4 / 3}
        stroke={borderColor}
        content={((props: Record<string, unknown>) => {
          const { x, y, width, height: h, depth, index, name } = props as {
            x: number; y: number; width: number; height: number;
            depth: number; index: number; name: string;
          };
          if (depth === 0) return null;
          const fill = COLORS[index % COLORS.length];
          return (
            <g>
              <rect
                x={x} y={y} width={width} height={h}
                fill={fill} stroke={borderColor} strokeWidth={borderWidth}
                style={{ borderRadius: 3 }}
              />
              {width > 40 && h > 20 && (
                <text
                  x={x + width / 2} y={y + h / 2}
                  textAnchor="middle" dominantBaseline="middle"
                  fill="#fff" fontSize={11} pointerEvents="none"
                >
                  {name}
                </text>
              )}
            </g>
          );
        }) as never}
      />
    );
  }

  return (
    <div
      className="dhx"
      style={{ width: "100%", height, padding: 12, background: T.surface, borderRadius: T.rMd, ...style }}
    >
      <ResponsiveContainer width="100%" height="100%">
        {chart as React.ReactElement}
      </ResponsiveContainer>
    </div>
  );
}
