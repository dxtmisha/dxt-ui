// md5:e51953118e03ceddf7cb8338d1f0d707 true
export declare const propsValues: {
    adaptive: string[];
};
type PropsToken = {
    compact?: boolean;
    adaptive?: 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
};
/** Incoming navigation panel properties combined with responsive token flags. @keywords navigation panel props adaptive compact */
export type NavigationPanelProps = NavigationPanelPropsBasic<NavigationItemProps, NavigationListProps, NavigationRailProps, MotionAxisProps, MotionFadeProps> & PropsToken;
/** Default navigation panel property values. @keywords navigation panel defaults */
export declare const defaults: Record<never, never>;
export {};