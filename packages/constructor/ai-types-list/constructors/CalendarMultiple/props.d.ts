// md5:c72fc7eeb60dd64ab3d29311ffb81dcd true
import type { ConstrBind, NumberOrStringOrDate } from '@dxtmisha/functional';
type CalendarMultiplePropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    range?: boolean;
    adaptive?: 'desktop' | 'mobileAlways';
    container?: boolean;
};
/** Base props for CalendarMultiple. @keywords calendar multiple props range date */
export type CalendarMultiplePropsBasic = ModelProps<CalendarValue> & EnabledProps & CalendarPropsInclude & CalendarWeekdaysPropsInclude & CalendarItemPropsInclude & MotionAxisPropsInclude & MotionScrollPropsInclude & SkeletonPropsInclude & TextCalendarPropsInclude & TextNextMonthPropsInclude & TextPreviousMonthPropsInclude & {
    /** Selected date or date range. */
    value?: CalendarValue;
    /** Date determining first visible month. */
    viewDate?: NumberOrStringOrDate;
    /** Months shown side by side on desktop. */
    columns?: number;
    /** Months rendered in mobile scroll window. */
    mobileWindowSize?: number;
    /** Deterministic SSR layout before CSS media/container evaluation. */
    ssrLayout?: CalendarMultipleResolvedLayout;
    /** Explicit disabled dates list or predicate. */
    disabledDates?: CalendarDisabledDates;
    /** Explicit current date override for SSR. */
    today?: NumberOrStringOrDate;
    /** Highlight today's date. */
    showToday?: boolean;
    /** Render weekday headers. */
    showWeekdays?: boolean;
    /** Show days from adjacent months. */
    showOutsideDays?: boolean;
    /** Always render 6 week rows per month. */
    fixedWeeks?: boolean;
    /** Allow selecting outside-month days. */
    allowOutsideSelection?: boolean;
    /** Previous month button icon. */
    iconPrevious?: IconValue;
    /** Next month button icon. */
    iconNext?: IconValue;
    /** Attributes forwarded to navigation buttons. */
    buttonAttrs?: ConstrBind<ButtonPropsBasic>;
};
export type CalendarMultipleProps = CalendarMultiplePropsBasic & CalendarMultiplePropsToken;
/** Default CalendarMultiple props. */
export declare const defaultsCalendarMultiple: CalendarMultipleProps;