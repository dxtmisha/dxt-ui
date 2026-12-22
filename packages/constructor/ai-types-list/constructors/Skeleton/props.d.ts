// md5:0a998a80a5aff5b91d09692fff62c2e9 true
type SkeletonPropsToken = {};
/** Skeleton component base props. @keywords skeleton props active delay delayHide invisible */
export type SkeletonPropsBasic = {
    /** Enables skeleton loading mode. @keywords active skeleton */
    active?: boolean;
    /** Delay before showing the skeleton. @keywords delay show timing */
    delay?: number | string;
    /** Delay before hiding the skeleton. @keywords delayHide hide timing */
    delayHide?: number | string;
    /** Keeps content invisible when active. @keywords invisible hidden content */
    invisible?: boolean;
};
/** Complete skeleton props including design tokens. @keywords skeleton props type */
export type SkeletonProps = SkeletonPropsBasic & SkeletonPropsToken;
/** Default skeleton property values. @keywords skeleton defaults delay delayHide invisible */
export declare const defaultsSkeleton: {
    delay: number;
    delayHide: number;
    invisible: boolean;
};