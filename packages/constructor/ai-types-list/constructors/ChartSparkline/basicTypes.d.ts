// md5:17e15fb4f4f0e230b3461d0a1e3649c1 true
import type { ConstrBind } from '@dxtmisha/functional';

/** Sparkline visualization variant. @keywords sparkline variant chart line area bar */
export type ChartSparklineVariant = 'line' | 'area' | 'bar';

/** Sparkline curve interpolation mode. @keywords sparkline curve interpolation smooth linear step */
export type ChartSparklineCurve = 'smooth' | 'linear' | 'step';

/** Sparkline structured point entry. @keywords sparkline point data entry */
export type ChartSparklinePoint = {
    /** Numeric point value. */
    value: number;
    /** Optional point label. */
    label?: string;
    /** Optional per-bar palette name. */
    palette?: string;
};

/** Single sparkline input entry (plain number or structured point). @keywords sparkline value input number point */
export type ChartSparklineValue = number | ChartSparklinePoint;

/** Input data array for ChartSparkline. @keywords sparkline list array input data */
export type ChartSparklineList = readonly ChartSparklineValue[];

/** Normalized sparkline data point with viewBox coordinates and flags. @keywords sparkline item point normalized coordinates viewBox */
export type ChartSparklineItem = {
    /** Unique item key. */
    key: string;
    /** Zero-based item index. */
    index: number;
    /** Finite numeric value. */
    value: number;
    /** Optional point label. */
    label?: string;
    /** Optional palette override. */
    palette?: string;
    /** SVG viewBox X coordinate. */
    x: number;
    /** SVG viewBox Y coordinate. */
    y: number;
    /** CSS percentage X coordinate. */
    percentX: `${number}%`;
    /** CSS percentage Y coordinate. */
    percentY: `${number}%`;
    /** Bar height percentage for bar variant. */
    barHeightPercent: `${number}%`;
    /** Whether this point holds the minimum value. */
    isMin: boolean;
    /** Whether this point holds the maximum value. */
    isMax: boolean;
    /** Whether this point is the final entry. */
    isLast: boolean;
};

/** Component registration map for embedding ChartSparkline. @keywords sparkline include component registration embed */
export type ChartSparklineComponentInclude = {
    /** ChartSparkline component reference. */
    chartSparkline?: object;
};

/** Props inclusion contract for parents forwarding ChartSparkline attributes. @keywords sparkline props include attrs forwarding */
export type ChartSparklinePropsInclude<ChartSparkline extends ChartSparklinePropsBasic = ChartSparklinePropsBasic> = {
    /** Additional attributes forwarded to ChartSparkline. */
    chartSparklineAttrs?: ConstrBind<ChartSparkline>;
};