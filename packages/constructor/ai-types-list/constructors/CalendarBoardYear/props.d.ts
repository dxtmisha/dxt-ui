// md5:1bfd567a5d1a2cd9d1b157117867a0b8 true
import type { GeoFirstDay, NumberOrStringOrDate } from '@dxtmisha/functional';
type CalendarBoardYearPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
};
/** Properties of the calendar board year view (mini-months grid). @keywords calendar board year view props API */
export type CalendarBoardYearPropsBasic<Calendar extends CalendarPropsBasic = CalendarPropsBasic> = EnabledProps & CalendarPropsInclude<Calendar> & SkeletonPropsInclude & {
    /** Anchor date determining the displayed year (YYYY-MM-DD). @keywords viewDate anchor year date */
    viewDate?: NumberOrStringOrDate;
    /** Events rendered as indicator dots on matching days. @keywords events indicators dots markers */
    events?: readonly CalendarBoardEventInput[];
    /** BCP 47 locale identifier. @keywords locale language i18n */
    locale?: string;
    /** Explicit first day of week override. @keywords firstDayOfWeek week start */
    firstDayOfWeek?: GeoFirstDay;
    /** Explicit today override for deterministic SSR. @keywords today SSR override now */
    today?: NumberOrStringOrDate;
    /** Highlights today inside mini-months. @keywords showToday highlight current day */
    showToday?: boolean;
    /** Maximum indicator dots shown per day cell. @keywords maxDots dots limit */
    maxDots?: number;
};
export type CalendarBoardYearProps = CalendarBoardYearPropsBasic & CalendarBoardYearPropsToken;
/** Default values for the calendar board year properties. @keywords defaults calendar board year showToday maxDots */
export declare const defaultsCalendarBoardYear: {
    showToday: boolean;
    maxDots: number;
};