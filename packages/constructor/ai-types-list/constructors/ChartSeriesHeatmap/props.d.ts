// md5:1aef6bc68c1ab9433b3cb1fd1a3f4bfc true
type ChartSeriesHeatmapPropsToken = {
  coloredLabel?: boolean;
};
/** Base properties for a heatmap series including data, palette, labels, focus, opacity, and cell styling. @keywords ChartSeriesHeatmap props series heatmap */
export type ChartSeriesHeatmapPropsBasic = ChartScalePropsInclude & {
  /** Series identifier. */
  name?: string;
  /** Series label used in legend and tooltip. */
  label?: string;
  /** Matrix points with x, y, and intensity value or size. */
  data?: ChartDataList;
  /** Design-system palette name. */
  palette?: string;
  /** Cell value label visibility mode. */
  labelVisibility?: ChartVisibilityMode;
  /** Explicit focused cell index. */
  focusIndex?: number;
  /** Minimum cell fill opacity for lowest intensity (0..1). */
  minOpacity?: number;
  /** Maximum cell fill opacity for highest intensity (0..1). */
  maxOpacity?: number;
  /** Gap between adjacent cells in CSS pixels. */
  cellGap?: number;
  /** Cell corner radius in CSS pixels. */
  cellRadius?: number;
};
export type ChartSeriesHeatmapProps = ChartSeriesHeatmapPropsBasic & ChartSeriesHeatmapPropsToken;
/** Default heatmap series opacity and cell styling values. @keywords ChartSeriesHeatmap defaults */
export declare const defaultsChartSeriesHeatmap: {
  minOpacity: number;
  maxOpacity: number;
  cellGap: number;
  cellRadius: number;
};