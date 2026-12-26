// md5:cb06cfd1743762b84f9707f4def79003 true
export type { ChartLegendItem };
/** Slot props passed to a ChartLegend item slot. @keywords chartLegend slot props item index */
export type ChartLegendItemSlotProps = {
    /** Legend item data. @keywords chartLegend item data legend */
    item: ChartLegendItem;
    /** Item index. @keywords chartLegend index position */
    index: number;
};
/** Component registry inclusion contract for ChartLegend. @keywords chartLegend component include registry */
export type ChartLegendComponentInclude = {
    /** ChartLegend component. @keywords chartLegend legend chart component */
    chartLegend?: object;
};
/** Props inclusion contract for ChartLegend. @keywords chartLegend props include attrs */
export type ChartLegendPropsInclude<ChartLegend extends ChartLegendPropsBasic = ChartLegendPropsBasic> = {
    /** Additional attributes forwarded to ChartLegend. @keywords chartLegend attrs bind props */
    chartLegendAttrs?: ConstrBind<ChartLegend>;
};