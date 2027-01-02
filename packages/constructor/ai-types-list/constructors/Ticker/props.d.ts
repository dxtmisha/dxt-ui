// md5:aa7bdd5f09261f9269baebf915ba174b true
type TickerPropsToken = {};
/** Basic properties of the Ticker component. @keywords ticker props list label duration paused controlHide iconPause iconPlay */
export type TickerPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic> = ButtonPropsInclude<Button> & SkeletonPropsInclude & TextPausePropsInclude & TextPlayPropsInclude & TextTickerPropsInclude & {
    /** News items of the ticker. @keywords ticker list items */
    list?: readonly TickerItem[];
    /** Label before the news, e.g. "Breaking". @keywords label badge */
    label?: string;
    /** Duration of one full run in seconds. @keywords duration time speed */
    duration?: number;
    /** Stops the movement. @keywords paused stop */
    paused?: boolean;
    /** Hides the pause button. @keywords controlHide button hide */
    controlHide?: boolean;
    /** Icon of the pause button. @keywords iconPause pause icon */
    iconPause?: IconValue;
    /** Icon of the play button. @keywords iconPlay play icon */
    iconPlay?: IconValue;
};
/** Incoming properties of the Ticker component. @keywords ticker props */
export type TickerProps = TickerPropsBasic & TickerPropsToken;
/** Default values for Ticker properties. @keywords ticker defaults iconPause iconPlay */
export declare const defaultsTicker: {
    iconPause: string;
    iconPlay: string;
};