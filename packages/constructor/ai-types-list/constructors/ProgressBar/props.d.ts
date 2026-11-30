// md5:19428a0de46145ee386ab1b65011a16f true
type ProgressBarPropsToken = {
    overlay?: boolean;
};
/** Basic properties for ProgressBar component @keywords progress-bar, props */
export type ProgressBarPropsBasic = SkeletonPropsInclude & {
    /** Focus item index */
    focus?: string;
    /** Data value */
    value?: string | number | ProgressBarItem | ProgressBarList;
    /** Maximum value */
    max?: string | number;
    /** Active color */
    color?: string;
    /** Palette name */
    palette?: string;
    /** Show label status */
    showLabel?: boolean;
};
/** Complete properties for ProgressBar component @keywords progress-bar, props */
export type ProgressBarProps = ProgressBarPropsBasic & ProgressBarPropsToken;
/** Default properties for ProgressBar component @keywords progress-bar, defaults */
export declare const defaultsProgressBar: {};