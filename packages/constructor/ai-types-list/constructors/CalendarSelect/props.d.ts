// md5:3059d43a26a5a584cf3d98faa1b4ce3a true
import type { ConstrBind, NumberOrStringOrDate } from '@dxtmisha/functional';
type CalendarSelectPropsToken = {
  disabled?: boolean;
  readonly?: boolean;
  range?: boolean;
};
/** Base properties of the CalendarSelect component. @keywords calendar, select, date, range, props, basic */
export type CalendarSelectPropsBasic = ModelProps<CalendarValue> & EnabledProps & CalendarPropsInclude & CalendarWeekdaysPropsInclude & CalendarItemPropsInclude & MotionAxisPropsInclude & ScrollbarPropsInclude & SkeletonPropsInclude & TextCalendarPropsInclude & TextNextMonthPropsInclude & TextPreviousMonthPropsInclude & TextSelectMonthPropsInclude & TextSelectYearPropsInclude & TextTodayPropsInclude & {
  /** Selected date or date range value. */
  value?: CalendarValue;
  /** Date controlling which month is displayed. */
  viewDate?: NumberOrStringOrDate;
  /** Controlled active view mode: days, months, or years. */
  viewMode?: CalendarSelectViewMode;
  /** Initial uncontrolled view mode. */
  defaultViewMode?: CalendarSelectViewMode;
  /** Explicit minimum selectable year in the year grid. */
  minYear?: number;
  /** Explicit maximum selectable year in the year grid. */
  maxYear?: number;
  /** Explicitly disabled dates as a list or predicate. */
  disabledDates?: CalendarDisabledDates;
  /** Explicit current date override for deterministic SSR. */
  today?: NumberOrStringOrDate;
  /** Whether to highlight today's date. */
  showToday?: boolean;
  /** Whether to render the weekday header row. */
  showWeekdays?: boolean;
  /** Whether to display days from adjacent months. */
  showOutsideDays?: boolean;
  /** Whether to always render 6 week rows. */
  fixedWeeks?: boolean;
  /** Whether days from adjacent months can be selected. */
  allowOutsideSelection?: boolean;
  /** Controlled hovered date for synchronized range preview. */
  hoveredDate?: CalendarDateString;
  /** Icon for the previous month button. */
  iconPrevious?: IconValue;
  /** Icon for the next month button. */
  iconNext?: IconValue;
  /** Chevron icon for the month/year switcher button. */
  iconChevron?: IconValue;
  /** Icon for the jump-to-today button. */
  iconToday?: IconValue;
  /** Shared attributes forwarded to navigation and period buttons. */
  buttonAttrs?: ConstrBind<ButtonPropsBasic>;
};
export type CalendarSelectProps = CalendarSelectPropsBasic & CalendarSelectPropsToken;
/** Default values for CalendarSelect properties. @keywords calendar, select, defaults */
export declare const defaultsCalendarSelect: CalendarSelectProps;
export {};