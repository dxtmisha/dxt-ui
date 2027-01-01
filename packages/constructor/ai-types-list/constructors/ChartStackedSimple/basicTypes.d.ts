// md5:d2e6e77868c04c7271c7308f3f59d735 true
import type { ConstrBind } from '@dxtmisha/functional';
export type ChartStackedSimpleItem = {
    key?: string;
    label: string;
    value: number;
    valueLabel?: string;
    palette?: string;
};
export type ChartStackedSimpleList = readonly ChartStackedSimpleItem[];
export type ChartStackedSimpleSegment = {
    key: string;
    index: number;
    label: string;
    value: number;
    formattedValue: string;
    percent: number;
    widthPercent: `${number}%`;
    percentLabel: string;
    palette?: string;
    opacityFallback?: string;
};
/** Scoped props passed to the ChartStackedSimple `#legend` slot. @keywords legend slot props segments select */
export type ChartStackedSimpleLegendSlotProps = {
    segments: readonly ChartStackedSimpleSegment[];
    activeIndex: number | undefined;
    selectSegment: (index: number) => void;
};
/** Component registration map for embedding ChartStackedSimple. @keywords component include registration map */
export type ChartStackedSimpleComponentInclude = {
    chartStackedSimple?: object;
};
/** Props inclusion contract for parents forwarding ChartStackedSimple attributes. @keywords props include attrs forwarding */
export type ChartStackedSimplePropsInclude<ChartStackedSimple extends ChartStackedSimplePropsBasic = ChartStackedSimplePropsBasic> = {
    chartStackedSimpleAttrs?: ConstrBind<ChartStackedSimple>;
};