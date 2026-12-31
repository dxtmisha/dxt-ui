---
name: ui-charts-and-graphs
description: Charts (`Chart`, `ChartSeries*`, `ChartAxis`, `ChartGrid`, `ChartLegend`, `ChartTooltip`, `ChartSparkline`, `Chart*Simple` pie, gauge, radar, bar, funnel, treemap). Use when building graphs, diagrams, dashboards, sparklines or KPI visuals.
---

# Charts and Graphs

Two independent families. For behaviour details use `@dxtmisha/constructor:constructor-charts-mechanics.md`.

## 1. Ready Components

| Constructor | Purpose |
| :--- | :--- |
| `Chart` | Axes and several series: scale, focus, tooltip, legend, empty state |
| `ChartSparkline` | Tiny inline line, area or bars |
| `ChartBarSimple` | Ranked bars with values |
| `ChartStackedSimple` | One segmented bar |
| `ChartPieSimple` | Pie or donut |
| `ChartGaugeSimple` | Gauge or activity rings |
| `ChartRadarSimple` | Radar (spider) |
| `ChartBulletSimple` | Value against target and ranges |
| `ChartFunnelSimple` | Conversion funnel |
| `ChartTreemapSimple` | Treemap |

## 2. Subcomponents — Low Priority

**Use ready components first.** A subcomponent is a part of a ready component and has **low priority**: take it only when the props and slots of the ready component cannot do the job.

| Subcomponent | Part of | Purpose |
| :--- | :--- | :--- |
| `ChartSeriesLine` | `Chart` | Line or area |
| `ChartSeriesBar` | `Chart` | Bars: grouped, stacked, overlaid, floating |
| `ChartSeriesScatter` | `Chart` | Points and bubbles, trend line |
| `ChartSeriesRange` | `Chart` | Band between two values |
| `ChartSeriesLollipop` | `Chart` | Stem with a marker, dumbbell |
| `ChartSeriesWaterfall` | `Chart` | Running positive and negative changes |
| `ChartSeriesBoxplot` | `Chart` | Quartiles and outliers |
| `ChartSeriesCandlestick` | `Chart` | Open, high, low, close |
| `ChartSeriesHeatmap` | `Chart` | Cells with intensity |
| `ChartReferenceLine` | `Chart` | Target or threshold line |
| `ChartAxis`, `ChartGrid` | `Chart` | Axis labels and grid lines |
| `ChartLegend`, `ChartTooltip` | `Chart` | Legend and tooltip |

## 3. Choosing

- Trend over an axis, several series, keyboard focus and tooltip: `Chart`.
- One dataset in a card: a `*Simple` chart.
- A number with a mini trend: `ChartSparkline`.
- Check the props of the concrete component in the active library's `ai-types.md`.
