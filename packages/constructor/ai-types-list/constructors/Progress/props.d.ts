// md5:5f6d40e7322508c524da84e583662fb6 true
/** Token properties for Progress. @keywords token progress */
type ProgressPropsToken = {
    point?: boolean;
    linear?: boolean;
    circular?: boolean;
    indeterminate?: 'type1' | 'type2' | 'type3';
    position?: 'top' | 'bottom' | 'static';
    dense?: boolean;
    inverse?: boolean;
};
/** Basic properties for Progress. @keywords basic progress */
export type ProgressPropsBasic = AriaLabelPropsInclude & TextLoadingPropsInclude & ClientOnlyPropsInclude & {
    /** Whether the progress is visible. @keywords visible */
    visible?: boolean;
    /** Current progress value. @keywords value */
    value?: number | string;
    /** Maximum progress value. @keywords max */
    max?: number | string;
    /** Whether to use linear progress. @keywords linear */
    linear?: boolean;
    /** Whether to use circular progress. @keywords circular */
    circular?: boolean;
    /** Whether to display a stop indicator dot on linear progress (determinate value or indeterminate="type1"; ignored for circular). @keywords point indicator */
    point?: boolean;
    /** Delay before showing. @keywords delay */
    delay?: number | string;
    /** Delay before hiding. @keywords delayHide */
    delayHide?: number | string;
};
/** Incoming properties for Progress. @keywords progress props */
export type ProgressProps = ProgressPropsBasic & ProgressPropsToken;
/** Default values for Progress properties. @keywords defaults progress */
export declare const defaultsProgress: {
    linear: boolean;
    indeterminate: string;
    position: string;
    clientOnly: boolean;
    max: number;
    delay: number;
    delayHide: number;
};