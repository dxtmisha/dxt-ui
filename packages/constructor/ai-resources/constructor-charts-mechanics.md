---
name: constructor-charts-mechanics
description: Chart mechanics — data and series registration, sizing, focus, tooltip, legend and select events, empty and skeleton states. Use when building on Chart constructors or debugging chart behaviour. For choosing a chart use `ui-charts-and-graphs.md`.
---

# Chart Mechanics (`@dxtmisha/constructor`)

Prop lists, types and defaults are in `ai-types.md`. `Ui*` is a placeholder component prefix.

## 1. Feeding a `Chart`

```ts
// one series: named 'main', its type comes from the `type` prop
const single = [{ x: 1, y: 24 }, { x: 2, y: 52 }]

// several series
const many = [
  { name: 'sales', label: 'Sales', type: 'bar', data: [{ x: 1, y: 35 }] },
  { name: 'plan', label: 'Plan', type: 'line', data: [{ x: 1, y: 40 }] }
]
```

Or declare series as children of the default slot:

```vue
<UiChart>
  <UiChartSeriesLine name="plan" :data="plan" />
  <UiChartReferenceLine name="target" :data="target" />
</UiChart>
```

- **With a default slot the chart draws only the slot**: series from `data` are not rendered by themselves.
- A child with `data` **registers** by `name`, replacing a `data` entry with the same name, and then takes part in the scale, legend and tooltip. Give every child its own `name`.
- A child without `data` draws the chart series with that `name`.
- Own `min*`, `max*`, `stacked*`, tick, padding or size props on a child give it a separate scale, which no longer matches the chart.
- Series built from `data` exist only if their components are listed in the design's `components`.
- Point fields: `x`, `y` (a number, or `[from, to]` for ranges and floating bars), `label`, `size`, `palette`, `showLabel`. Candlestick: `open`, `high`, `low`, `close`. Boxplot: `min`, `q1`, `median`, `q3`, `max`, `outliers`. Waterfall: `isTotal`. A `null` value leaves a gap (`connectNulls` joins line and range).

Series constructors: `ChartSeriesLine`, `ChartSeriesBar`, `ChartSeriesScatter`, `ChartSeriesRange`, `ChartSeriesLollipop`, `ChartSeriesWaterfall`, `ChartSeriesBoxplot`, `ChartSeriesCandlestick`, `ChartSeriesHeatmap`, and `ChartReferenceLine`.

## 2. Size and Rendering

- Without `width` / `height` the size is measured from the element, and grid and series draw only after it is known. **Give the container a height** in styles.
- `clientOnly` renders after mount (SSR). `isSkeleton` shows the loading state.
- No data (no series, or all points `null`): slot `empty`, otherwise a placeholder with the `noData` text.
- Slots `default`, `grid`, `axisX`, `axisY`, `tooltip`, `legend`, `empty` replace the built-in part.
- `maxPoints` downsamples large series.

## 3. Focus, Tooltip, Events

| Input | Result |
| :--- | :--- |
| pointer or touch move | focuses the nearest point |
| click, `Enter`, `Space` | `select` |
| `←` / `→`, `Home`, `End` | moves along the series |
| `↑` / `↓` | switches series |
| `Escape`, pointer leave, touch end | clears focus |

- `groupTooltip` (**on by default**): one tooltip with all series at the same axis value. Off, bar series focus the bar under the pointer.
- Events: `focusChange(item)` (`undefined` when cleared), `select(item)`, `legendSelect(item)`.
- `select` gives `{ name, x, y, index }`: `x` / `y` are **chart coordinates, not data values** — read the data by `name` and `index` (with `maxPoints` the index refers to the downsampled list).
- **The legend does not hide series**: filter `data` yourself.
- Exposed: `updateSize`, `updateOverlap`, `getFocus`, `clearFocus`.
- `disabled` turns interaction off; `ariaLabel` names the figure.

## 4. Parts and Styling

- `ChartAxis`, `ChartGrid`, `ChartLegend`, `ChartTooltip` read the chart context. Outside it they need their own data: `items` for the legend and tooltip (`open`, `x`, `y` place the tooltip), size and bounds for axis and grid.
- State classes: `--ready`, `--empty`, `--dense` (many vertical grid lines, see `denseThreshold`).
- Compact axes: the `compact` prop or a narrow container (`chartCompact` mixin).
- Overlapping labels are hidden with `data-chart-label-hidden` (`labelCollisionGap`).

## 5. Standalone Charts

They take their own `data` and need no series children.

| Chart | `data` |
| :--- | :--- |
| `ChartSparkline` | numbers or `{ value, label, palette }` |
| `ChartBarSimple` | `{ label, value, valueLabel, palette }` |
| `ChartStackedSimple` | `{ label, value }` |
| `ChartPieSimple` | `{ label, value }` |
| `ChartGaugeSimple` | a single `value` / `min` / `max` / `target`, or a list of rings |
| `ChartRadarSimple` | series `{ name, values }` plus `axes` (at least 3) |
| `ChartBulletSimple` | `{ label, value, target, max, ranges }` |
| `ChartFunnelSimple` | `{ label, value }` |
| `ChartTreemapSimple` | `{ label, value, group }` |

- **`ChartBarSimple` collapses what does not fit** (`maxItems`, `minBarWidth`) into a last bar `+N` with the summed value.
- `select` is emitted only by Pie, Stacked, Gauge, Radar and Treemap, when `interactive` (default). `activeIndex` sets the highlighted part.
- Slots: `empty` (all except Sparkline); `legend` (Stacked, Pie, Gauge, Radar), `center` (Pie, Gauge), `tile` (Treemap).
