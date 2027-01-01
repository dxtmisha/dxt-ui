// md5:1fd0b6d86b81ac25e99dd4a0564efbff true
import type { ConstrBind } from '@dxtmisha/functional';
/** Raw input item for ChartPieSimple pie chart data @keywords pie chart data input slice item label value */
export type ChartPieSimpleItem = {
    /** Optional stable unique key */
    key?: string;
    /** Slice category label */
    label: string;
    /** Positive numeric value */
    value: number;
    /** Optional formatted value override */
    valueLabel?: string;
    /** Optional design-system palette name */
    palette?: string;
};
/** Input data array for ChartPieSimple @keywords pie chart data array list input items */
export type ChartPieSimpleList = readonly ChartPieSimpleItem[];
/** Computed SVG slice descriptor for ChartPieSimple @keywords pie chart slice svg arc path percent offset descriptor geometry */
export type ChartPieSimpleSlice = {
    /** Unique slice key */
    key: string;
    /** Zero-based slice index */
    index: number;
    /** Category label */
    label: string;
    /** Positive numeric value */
    value: number;
    /** Formatted numeric value string */
    formattedValue: string;
    /** Share of total in [0..100] */
    percent: number;
    /** Formatted percentage label */
    percentLabel: string;
    /** Resolved palette name */
    palette?: string;
    /** SVG arc path string (`d`) */
    path: string;
    /** Horizontal unit vector along slice bisector */
    offsetX: number;
    /** Vertical unit vector along slice bisector */
    offsetY: number;
    /** Optional tonal opacity fallback when no palette is supplied */
    opacityFallback?: string;
};
/** Scoped props passed to the ChartPieSimple `#center` slot @keywords pie chart center slot props active slice total formatted total */
export type ChartPieSimpleCenterSlotProps = {
    /** Currently hovered or focused slice */
    activeSlice?: ChartPieSimpleSlice;
    /** Total sum of all positive slice values */
    total: number;
    /** Locale-formatted total sum */
    formattedTotal: string;
};
/** Scoped props passed to the ChartPieSimple `#legend` slot @keywords pie chart legend slot props slices active index select */
export type ChartPieSimpleLegendSlotProps = {
    /** Computed slice descriptors */
    slices: readonly ChartPieSimpleSlice[];
    /** Currently active slice index */
    activeIndex: number | undefined;
    /** Selects a slice by index */
    selectSlice: (index: number) => void;
};
/** Component registration map for embedding ChartPieSimple @keywords pie chart component include registration embed */
export type ChartPieSimpleComponentInclude = {
    /** ChartPieSimple component reference */
    chartPieSimple?: object;
};
/** Props inclusion contract for parents forwarding ChartPieSimple attributes @keywords pie chart props include attrs forward parents contract */
export type ChartPieSimplePropsInclude<ChartPieSimple extends ChartPieSimplePropsBasic = ChartPieSimplePropsBasic> = {
    /** Additional attributes forwarded to ChartPieSimple */
    chartPieSimpleAttrs?: ConstrBind<ChartPieSimple>;
};