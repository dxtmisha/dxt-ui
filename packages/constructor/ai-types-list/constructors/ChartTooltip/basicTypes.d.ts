// md5:7b4fb6fda7b95a99c02649676de8e600 true
export type { ChartTooltipItem };
/** Props passed to the ChartTooltip item slot. @keywords chartTooltip slot item props index */
export type ChartTooltipItemSlotProps = {
    item: ChartTooltipItem;
    index: number;
};
/** Component registry inclusion contract for ChartTooltip. @keywords chartTooltip component include registry */
export type ChartTooltipComponentInclude = {
    chartTooltip?: object;
};
/** Props inclusion contract for ChartTooltip. @keywords chartTooltip props include attrs bind */
export type ChartTooltipPropsInclude<ChartTooltip extends ChartTooltipPropsBasic = ChartTooltipPropsBasic> = {
    chartTooltipAttrs?: ConstrBind<ChartTooltip>;
};