---
name: constructor-charts-properties
description: Per-component properties.json setup for Chart, ChartSeries*, ChartAxis, ChartGrid, ChartLegend, ChartTooltip, Chart*Simple, ChartSparkline. Use when configuring graphs, dashboards or KPI visuals in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Charts: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-charts-and-graphs.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- Series colours come from the palette: add `"@@palette": "{palette}"` to each series and simple chart.
- `compact*` variables are applied by `~adaptive` / `~container` compact options: set both the normal and the compact value.

## 2. Components

### `Chart`
Style `#body`, `#canvas`, axis areas, `#empty`, `#legend`; `~axisVisibility` hides axes. Add `~size` variants for height.
- Elements: `#body` `#top` `#axisX` `#axisY` `#canvas` `#empty` `#emptyLine` `#emptyLabel` `#legend`
- Modifiers: `~compact`; `~disabled`; `~auto`; `~axisVisibility` (all, x, y, none) default `all`
- A library usually adds: `~size`

```json
{
  "main": "{d.chart}",
  "#body": {"column-gap": "{sys.spacing.xs}", "row-gap": "{sys.spacing.x}"}
}
```

### `ChartSparkline`
Set size (`width`, `height`), stroke, bar and point values, dash patterns and gradient opacity. `~variant`, `~curve`, `~lineStyle`, `~size` already switch behaviour.
- Variables: `width` (fallback `120px`), `height` (fallback `36px`), `strokeWidth` (fallback `2`), `barGap` (fallback `2px`), `barRadius` (fallback `2px`), `pointSize` (fallback `2.5px`), `dashArray` (fallback `4 3`), `dotArray` (fallback `1 3`), `gradientStartOpacity` (fallback `0.28`), `gradientEndOpacity` (fallback `0`)
- Elements: `#svg` `#gradient` `#area` `#path` `#bars` `#bar` `#point` `#empty` `#emptyLine`
- Modifiers: `~variant` (line, area, bar) default `line`; `~curve` (smooth, linear, step) default `smooth`; `~lineStyle` (solid, dashed, dotted) default `solid`; `~size` (sm, md, lg) default `md`

```json
{
  "main": "{d.chartSparkline}",
  "width": "{ref.spacing.32}",
  "height": "{ref.spacing.9}",
  "strokeWidth": "2",
  "barGap": "{ref.spacing.2px}",
  "barRadius": "{sys.rounded.xs}",
  "pointSize": "2.5px",
  "dashArray": "4 3",
  "dotArray": "1 3",
  "gradientStartOpacity": "{sys.opacity.primary.disabled}",
  "gradientEndOpacity": "0"
}
```

### `ChartBarSimple`
Set `verticalHeight`, `barSize`, `itemsGap` and their compact twins; `~orientation` switches direction.
- Variables: `verticalHeight`, `compactHeight`, `barSize`, `compactBarSize`, `itemsGap`, `compactGap`
- Elements: `#item` `#valueLabel` `#bar` `#label` `#empty` `#emptyBars` `#emptyBar` `#emptyLabel`
- Modifiers: `~orientation` (vertical, horizontal) default `vertical`; `~adaptive` (full, compactAlways)

```json
{
  "main": "{d.chartBarSimple}",
  "verticalHeight": "{ref.spacing.64}",
  "compactHeight": "{ref.spacing.32}",
  "barSize": "{sys.spacing.sm}",
  "compactBarSize": "{sys.spacing.xs}",
  "itemsGap": "{sys.spacing.xs}",
  "compactGap": "{sys.spacing.x}"
}
```

### `ChartStackedSimple`
Set `barHeight`, `segmentGap`, legend gaps and `markerSize`; `valueDisplay` is set to `none` by the compact option.
- Variables: `barHeight` (fallback `12px`), `compactBarHeight`, `segmentGap` (fallback `2px`), `gap`, `legendGap`, `itemGap`, `markerSize` (fallback `10px`), `valueDisplay` (fallback `inline`)
- Elements: `#track` `#segment` `#legend` `#legendItem` `#legendMarker` `#legendLabel` `#legendValue` `#empty` `#emptyTrack` `#emptyLabel`
- Modifiers: `~size` (sm, md, lg) default `md`; `~adaptive` (full, compactAlways) default `full`; `~container`

```json
{
  "main": "{d.chartStackedSimple}",
  "barHeight": "{sys.spacing.sm}",
  "compactBarHeight": "{sys.spacing.xs}",
  "segmentGap": "{ref.spacing.2px}",
  "gap": "{sys.spacing.sm}",
  "legendGap": "{sys.spacing.md}",
  "itemGap": "{sys.spacing.xs}",
  "markerSize": "{sys.spacing.xs}"
}
```

### `ChartPieSimple`
Set `chartSize`, `compactChartSize`, gaps, `markerSize`, `activeOffset` (shift of the focused slice). `~donut` cuts the centre; `layoutDirection` is switched by the compact option.
- Variables: `chartSize` (fallback `180px`), `compactChartSize`, `gap`, `legendGap`, `itemGap`, `markerSize` (fallback `10px`), `activeOffset` (fallback `5px`), `layoutDirection` (fallback `row`)
- Elements: `#visual` `#svg` `#slice` `#center` `#centerValue` `#centerLabel` `#legend` `#legendItem` `#legendMarker` `#legendLabel` `#legendValue` `#empty` `#emptyRing` `#emptyLabel`
- Modifiers: `~donut`; `~legendPosition` (bottom, right) default `right`; `~adaptive` (full, compactAlways) default `full`; `~container`

```json
{
  "main": "{d.chartPieSimple}",
  "chartSize": "{ref.spacing.44}",
  "compactChartSize": "{ref.spacing.36}",
  "gap": "{sys.spacing.lg}",
  "legendGap": "{sys.spacing.xs}",
  "itemGap": "{sys.spacing.xs}",
  "markerSize": "{sys.spacing.sm}",
  "activeOffset": "{sys.spacing.x}"
}
```

### `ChartGaugeSimple`
Set `chartSize`, `compactChartSize`, gaps, `markerSize`; `~shape` and `~legendPosition` change the layout.
- Variables: `chartSize` (fallback `180px`), `compactChartSize`, `gap`, `legendGap`, `itemGap`, `markerSize` (fallback `10px`), `layoutDirection` (fallback `row`)
- Elements: `#visual` `#svg` `#track` `#arc` `#target` `#center` `#centerValue` `#centerLabel` `#legend` `#legendItem` `#legendMarker` `#legendLabel` `#legendValue` `#empty` `#emptyRing` `#emptyLabel`
- Modifiers: `~shape` (arch, semicircle, circle) default `arch`; `~legendPosition` (bottom, right) default `right`; `~adaptive` (full, compactAlways) default `full`; `~container`

```json
{
  "main": "{d.chartGaugeSimple}",
  "chartSize": "{ref.spacing.44}",
  "compactChartSize": "{ref.spacing.36}",
  "gap": "{sys.spacing.lg}",
  "legendGap": "{sys.spacing.xs}",
  "itemGap": "{sys.spacing.xs}",
  "markerSize": "{sys.spacing.sm}"
}
```

### `ChartRadarSimple`
Set `chartSize`, `compactChartSize`, gaps, `markerSize`; define `~areaStyle` looks.
- Variables: `chartSize`, `compactChartSize`, `gap`, `legendGap`, `itemGap`, `markerSize` (fallback `10px`), `layoutDirection` (fallback `row`)
- Elements: `#visual` `#svg` `#grid` `#spoke` `#axisLabel` `#series` `#area` `#stroke` `#point` `#legend` `#legendItem` `#legendMarker` `#legendLabel` `#empty` `#emptyWeb` `#emptyLabel`
- Modifiers: `~gridShape` (polygon, circle) default `polygon`; `~areaStyle` (tinted, soft, none) default `tinted`; `~legendPosition` (bottom, right) default `bottom`; `~adaptive` (full, compactAlways) default `full`; `~container`

```json
{
  "main": "{d.chartRadarSimple}",
  "chartSize": "{ref.spacing.64}",
  "compactChartSize": "{ref.spacing.48}",
  "gap": "{sys.spacing.md}",
  "legendGap": "{sys.spacing.sm}",
  "itemGap": "{sys.spacing.xs}",
  "markerSize": "{sys.spacing.sm}"
}
```

### `ChartBulletSimple`
Set track, bar and target sizes with compact twins; `targetLabelDisplay` is set to `none` by the compact option.
- Variables: `trackHeight` (fallback `20px`), `compactTrackHeight`, `barHeight` (fallback `10px`), `compactBarHeight`, `targetWidth` (fallback `2px`), `targetHeight` (fallback `100%`), `itemsGap`, `compactGap`, `targetLabelDisplay` (fallback `inline`)
- Elements: `#item` `#header` `#label` `#values` `#value` `#targetValue` `#track` `#range` `#bar` `#target` `#empty` `#emptyTrack` `#emptyTarget` `#emptyLabel`
- Modifiers: `~size` (sm, md, lg) default `md`; `~adaptive` (full, compactAlways) default `full`; `~container`

```json
{
  "main": "{d.chartBulletSimple}",
  "trackHeight": "{sys.spacing.lg}",
  "compactTrackHeight": "{sys.spacing.md}",
  "barHeight": "{sys.spacing.sm}",
  "compactBarHeight": "{sys.spacing.xs}",
  "targetWidth": "{ref.spacing.2px}",
  "targetHeight": "100%",
  "itemsGap": "{sys.spacing.md}",
  "compactGap": "{sys.spacing.sm}"
}
```

### `ChartFunnelSimple`
Set `barHeight`, `itemsGap` with compact twins; `~align` moves the bars.
- Variables: `barHeight` (fallback `20px`), `compactBarHeight`, `itemsGap`, `compactGap`, `conversionDisplay` (fallback `inline-flex`)
- Elements: `#item` `#header` `#label` `#meta` `#value` `#conversion` `#track` `#bar` `#empty` `#emptyBars` `#emptyBar` `#emptyLabel`
- Modifiers: `~align` (start, center) default `center`; `~adaptive` (full, compactAlways) default `full`; `~container`

```json
{
  "main": "{d.chartFunnelSimple}",
  "barHeight": "{sys.spacing.lg}",
  "compactBarHeight": "{sys.spacing.md}",
  "itemsGap": "{sys.spacing.sm}",
  "compactGap": "{sys.spacing.xs}"
}
```

### `ChartTreemapSimple`
Set `chartHeight`, `compactHeight`, `tileGap`.
- Variables: `chartHeight`, `compactHeight`, `tileGap` (fallback `4px`)
- Elements: `#canvas` `#tile` `#tileLabel` `#tileValue` `#empty` `#emptyGrid` `#emptyLabel`
- Modifiers: `~adaptive` (full, compactAlways) default `full`; `~container`

```json
{
  "main": "{d.chartTreemapSimple}",
  "chartHeight": "{ref.spacing.64}",
  "compactHeight": "{ref.spacing.44}",
  "tileGap": "{sys.spacing.x}"
}
```

## 3. Subcomponents

### `ChartSeriesLine`
Set gradient opacity, dash patterns and `labelOffset`; define line width for `~lineSize` and looks for `~areaStyle`.
- Variables: `gradientStartOpacity`, `gradientEndOpacity`, `labelOffset`, `dashArray` (fallback `6 4`), `dotArray` (fallback `0.5 5`)
- Elements: `#svg` `#gradient` `#gradientStopStart` `#gradientStopEnd` `#area` `#path` `#empty` `#pointsSvg` `#points` `#point` `#labels` `#label`
- Modifiers: `~areaStyle` (none, gradient, soft, tinted, filled) default `gradient`; `~lineSize` (sm, md, lg, xl) default `md`; `~lineStyle` (solid, dashed, dotted) default `solid`; `~mutedStroke`; `~curve` (smooth, linear, step, stepBefore, stepAfter) default `smooth`

```json
{
  "main": "{d.chartSeriesLine}",
  "gradientStartOpacity": "{sys.opacity.primary.disabled}",
  "gradientEndOpacity": "{sys.opacity.hover}",
  "labelOffset": "{sys.spacing.x}",
  "dashArray": "6 4",
  "dotArray": "0.5 5"
}
```

### `ChartSeriesBar`
Set bar geometry (`gap`, `itemGap`, `maxSize`, `borderRadius`, `floatingInset`), `labelOffset`, gradient opacity; define `~barStyle` looks.
- Variables: `gap`, `itemGap`, `maxSize`, `borderRadius`, `floatingInset`, `labelOffset`, `gradientStartOpacity`, `gradientEndOpacity`
- Elements: `#svg` `#gradient` `#gradientStopStart` `#gradientStopEnd` `#track` `#item` `#connectors` `#connector` `#labels` `#label`
- Modifiers: `~barStyle` (filled, tinted, gradient) default `filled`; `~coloredLabel` on by default; `~showConnectors`; `~overlaid`; `~floating`; `~showTrack`

```json
{
  "main": "{d.chartSeriesBar}",
  "gap": "{sys.spacing.md}",
  "itemGap": "{ref.spacing.2px}",
  "maxSize": "{ref.spacing.8}",
  "borderRadius": "{sys.rounded.sm}",
  "floatingInset": "{ref.spacing.2px}",
  "labelOffset": "{sys.spacing.x}",
  "gradientStartOpacity": "{sys.opacity.primary.high}",
  "gradientEndOpacity": "{sys.opacity.border}"
}
```

### `ChartSeriesScatter`
Set `labelOffset`, `strokeWidth`, `focusScale`; `~shape` picks the marker, define `~pointStyle` looks.
- Variables: `labelOffset` (fallback `6px`), `strokeWidth` (fallback `2`), `focusScale` (fallback `1.35`)
- Elements: `#trendSvg` `#trendLine` `#points` `#point` `#marker` `#labels` `#label`
- Modifiers: `~pointStyle` (filled, tinted, outlined) default `filled`; `~shape` (circle, square, diamond, triangle) default `circle`; `~coloredLabel`

```json
{
  "main": "{d.chartSeriesScatter}",
  "labelOffset": "{sys.spacing.x}",
  "strokeWidth": "2",
  "focusScale": "1.35"
}
```

### `ChartSeriesRange`
Set gradient opacity and dash patterns; `~showBoundaries` shows the edge lines.
- Variables: `gradientStartOpacity` (fallback `0.38`), `gradientEndOpacity` (fallback `0.08`), `dashArray` (fallback `6 4`), `dotArray` (fallback `2 4`)
- Elements: `#svg` `#area` `#boundary` `#gradient`
- Modifiers: `~areaStyle` (tinted, soft, gradient, filled) default `tinted`; `~lineStyle` (solid, dashed, dotted) default `solid`; `~showBoundaries`

```json
{
  "main": "{d.chartSeriesRange}",
  "gradientStartOpacity": "{sys.opacity.primary.disabled}",
  "gradientEndOpacity": "{sys.opacity.hover}",
  "dashArray": "6 4",
  "dotArray": "0.5 5"
}
```

### `ChartSeriesLollipop`
Set `labelOffset`, `strokeWidth`, `focusScale`; define `~pointStyle` looks.
- Variables: `labelOffset` (fallback `6px`), `strokeWidth` (fallback `2`), `focusScale` (fallback `1.35`)
- Elements: `#svg` `#stem` `#points` `#point` `#marker` `#labels` `#label`
- Modifiers: `~pointStyle` (filled, tinted, outlined) default `filled`; `~coloredLabel`

```json
{
  "main": "{d.chartSeriesLollipop}",
  "labelOffset": "{sys.spacing.x}",
  "strokeWidth": "2",
  "focusScale": "1.35"
}
```

### `ChartSeriesWaterfall`
Set `maxSize`, `borderRadius` (read by code), `labelOffset`, gradient opacity; define `~barStyle` looks.
- Variables: `maxSize`, `borderRadius`, `labelOffset` (fallback `6px`), `gradientStartOpacity`, `gradientEndOpacity`
- Elements: `#svg` `#bar` `#connector` `#labels` `#label`
- Modifiers: `~barStyle` (filled, tinted, gradient) default `filled`; `~coloredLabel`

```json
{
  "main": "{d.chartSeriesWaterfall}",
  "maxSize": "{ref.spacing.8}",
  "borderRadius": "{sys.rounded.sm}",
  "labelOffset": "{sys.spacing.x}",
  "gradientStartOpacity": "{sys.opacity.primary.high}",
  "gradientEndOpacity": "{sys.opacity.border}"
}
```

### `ChartSeriesBoxplot`
`maxSize`, `borderRadius`, `strokeWidth` are read by code for SVG geometry: give plain numbers or lengths.
- Variables: `maxSize`, `borderRadius`, `strokeWidth`
- Elements: `#svg` `#item` `#whisker` `#cap` `#box` `#median` `#outlier`
- Modifiers: `~boxStyle` (tinted, filled, outlined) default `tinted`

```json
{
  "main": "{d.chartSeriesBoxplot}",
  "maxSize": "{ref.spacing.8}",
  "borderRadius": "{sys.rounded.sm}",
  "strokeWidth": "1.5"
}
```

### `ChartSeriesCandlestick`
`maxSize`, `borderRadius`, `wickWidth` are read by code for SVG geometry.
- Variables: `maxSize`, `borderRadius`, `wickWidth`
- Elements: `#svg` `#item` `#wick` `#body`
- Modifiers: `~candleStyle` (filled, hollow) default `filled`

```json
{
  "main": "{d.chartSeriesCandlestick}",
  "maxSize": "{ref.spacing.8}",
  "borderRadius": "{ref.spacing.2px}",
  "wickWidth": "1.5"
}
```

### `ChartSeriesHeatmap`
`cellRadius` is read by code; style `#cell` and `#label`.
- Variables: `cellRadius`
- Elements: `#svg` `#cell` `#labels` `#label`
- Modifiers: `~coloredLabel`

```json
{
  "main": "{d.chartSeriesHeatmap}",
  "cellRadius": "{sys.rounded.sm}"
}
```

### `ChartReferenceLine`
Set `angleSize` (label padding); `~lineStyle` picks dash.
- Variables: `angleSize`
- Elements: `#item` `#label`
- Modifiers: `~lineStyle` (solid, dashed, dotted) default `dashed`

```json
{
  "main": "{d.chartReferenceLine}",
  "angleSize": "{sys.spacing.xs}"
}
```

### `ChartAxis`
Set `paddingX` and the label font; `~axis` is set by code (`x` or `y`).
- Variables: `paddingX`
- Elements: `#item` `#measure` `#value` `#label` `#labelShort` `#secondary`
- Modifiers: `~axis` (x, y) default `x` [class set by code]

```json
{
  "main": "{d.chartAxis}",
  "link|font": "{font.labelSmall}",
  "paddingX": "{sys.spacing.x}"
}
```

### `ChartGrid`
Set `dashArray` and `dotArray`; `~lineStyle` and `~showBaseline` classes are set by code.
- Variables: `dashArray` (fallback `4 4`), `dotArray` (fallback `1 3`)
- Elements: `#svg` `#line`
- Modifiers: `~lineStyle` (solid, dashed, dotted) [class set by code]; `~showBaseline` [class set by code]

```json
{
  "main": "{d.chartGrid}",
  "dashArray": "4 4",
  "dotArray": "1 3"
}
```

### `ChartLegend`
Style `#item`, `#color`, `#label`.
- Elements: `#item` `#color` `#label`

```json
{
  "main": "{d.chartLegend}",
  "#label": {"link|font": "{font.labelMedium}"}
}
```

### `ChartTooltip`
Set `offset` (distance from the point); style `#body`, `#point`, `#label`.
- Variables: `offset`
- Elements: `#body` `#item` `#point` `#label`

```json
{
  "main": "{d.chartTooltip}",
  "offset": "{sys.spacing.sm}"
}
```
