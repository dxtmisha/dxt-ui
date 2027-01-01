// md5:68de6df7ba1eb47297be557363f7952c true
/** Raw KPI item for ChartBulletSimple. @keywords chart bullet simple kpi item input raw */
export type ChartBulletSimpleItem = {
    /** Stable unique key. @keywords key id */
    key?: string;
    /** KPI metric title. @keywords label title name */
    label: string;
    /** Current actual numeric value. @keywords value actual current */
    value: number;
    /** Target/goal benchmark value. @keywords target goal benchmark */
    target?: number;
    /** Explicit scale maximum. @keywords max scale limit */
    max?: number;
    /** Formatted actual value override. @keywords valueLabel format display */
    valueLabel?: string;
    /** Formatted target value override. @keywords targetLabel format display */
    targetLabel?: string;
    /** Ascending threshold ranges, e.g. `[50, 80, 100]`. @keywords ranges thresholds zones */
    ranges?: readonly number[];
    /** Design-system palette name. @keywords palette color theme */
    palette?: string;
};
/** Input array of KPI items. @keywords chart bullet simple list data */
export type ChartBulletSimpleList = readonly ChartBulletSimpleItem[];
/** Normalized qualitative background range band. @keywords range band background threshold */
export type ChartBulletSimpleRange = {
    /** Unique band key. @keywords key id */
    key: string;
    /** CSS percentage width. @keywords width percent */
    widthPercent: `${number}%`;
    /** Tonal opacity factor. @keywords opacity alpha transparency */
    opacity: string;
};
/** Normalized KPI bullet row with computed percentages. @keywords entry row computed percentages */
export type ChartBulletSimpleEntry = {
    /** Unique row key. @keywords key id */
    key: string;
    /** Zero-based row index. @keywords index position */
    index: number;
    /** KPI metric title. @keywords label title name */
    label: string;
    /** Actual numeric value. @keywords value actual */
    value: number;
    /** Target benchmark value. @keywords target goal */
    target?: number;
    /** Resolved maximum scale value. @keywords scaleMax scale limit */
    scaleMax: number;
    /** Formatted actual value. @keywords formattedValue display format */
    formattedValue: string;
    /** Formatted target value. @keywords formattedTarget display format */
    formattedTarget?: string;
    /** Completion percentage relative to target, or to `scaleMax` when target is omitted. @keywords completionPercent progress percent */
    completionPercent: number;
    /** Formatted completion percentage. @keywords completionLabel progress display */
    completionLabel: string;
    /** CSS percentage width of the actual bar. @keywords barWidthPercent width bar */
    barWidthPercent: `${number}%`;
    /** CSS percentage inline-start offset of the target marker. @keywords targetPositionPercent marker position */
    targetPositionPercent?: `${number}%`;
    /** Whether actual value meets or exceeds target. @keywords isAchieved reached success */
    isAchieved: boolean;
    /** Qualitative background range bands. @keywords ranges zones thresholds */
    ranges: readonly ChartBulletSimpleRange[];
    /** Design-system palette name. @keywords palette color theme */
    palette?: string;
};
/** Component registration map for embedding ChartBulletSimple. @keywords component include registration embed */
export type ChartBulletSimpleComponentInclude = {
    /** ChartBulletSimple component reference. @keywords component reference */
    chartBulletSimple?: object;
};
/** Props inclusion contract for parents forwarding ChartBulletSimple attributes. @keywords props include attrs forward */
export type ChartBulletSimplePropsInclude<ChartBulletSimple extends ChartBulletSimplePropsBasic = ChartBulletSimplePropsBasic> = {
    /** Additional attributes forwarded to ChartBulletSimple. @keywords attrs props forward */
    chartBulletSimpleAttrs?: ConstrBind<ChartBulletSimple>;
};