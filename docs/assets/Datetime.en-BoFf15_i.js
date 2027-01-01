import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Datetime - Date and Time Utility`}),`
`,c.jsx(n.h1,{id:`datetime-class`,children:`Datetime Class`}),`
`,c.jsxs(n.p,{children:[`A versatile wrapper around the native JavaScript `,c.jsx(n.code,{children:`Date`}),` object, designed to simplify working with dates and times. It combines formatting capabilities, calculations (date navigation), and cloning, relying on `,c.jsx(n.code,{children:`Geo`}),` and `,c.jsx(n.code,{children:`GeoIntl`}),` localization settings.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Simplified Management`}),` — intuitive methods for date navigation (moving to the start of the month, incrementing days, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Localization Out of the Box`}),` — automatic handling of time zones and formats based on `,c.jsx(n.code,{children:`Geo`}),` settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chaining`}),` — most methods return `,c.jsx(n.code,{children:`this`}),`, allowing for complex manipulations in a single line.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Support for Various Types`}),` — the constructor and methods accept strings (ISO), numbers (timestamp), or `,c.jsx(n.code,{children:`Date`}),` objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Cloning`}),` — easily create new instances based on current ones with time shifts.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`Datetime(date, type, code)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date?: NumberOrStringOrDate`}),` — date for initialization (ISO string, timestamp, or `,c.jsx(n.code,{children:`Date`}),` object).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: GeoDate = 'date'`}),` — default output format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = Geo.getLocation()`}),` — locale code (e.g., 'en-US').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// 1. Current time
const now = new Datetime()

// 2. Specific date
const dt = new Datetime('2024-03-15', 'datetime', 'en-US')

// 3. From timestamp
const fromTs = new Datetime(1710460800000)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`general-information`,children:`General Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getIntl(): GeoIntl`}),` — Returns a `,c.jsx(n.code,{children:`GeoIntl`}),` object for working with formatting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDate(): Date`}),` — Returns the original native `,c.jsx(n.code,{children:`Date`}),` object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(): GeoDate`}),` — Returns the set output type (`,c.jsx(n.code,{children:`date`}),`, `,c.jsx(n.code,{children:`datetime`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Returns the country and language code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHoursType(): GeoHours`}),` — Determines the hour format (12 or 24) for the current locale.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHour24(): boolean`}),` — Returns the current setting for displaying the 24-hour format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeZoneOffset(): number`}),` — Returns the time zone offset in minutes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeZone(style?: GeoTimeZoneStyle): string`}),` — Returns the time zone (supports `,c.jsx(n.code,{children:`minute`}),`, `,c.jsx(n.code,{children:`hour`}),`, `,c.jsx(n.code,{children:`ISO8601`}),`, `,c.jsx(n.code,{children:`RFC`}),` styles; default format with colon).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstDayCode(): GeoFirstDay`}),` — Returns the code for the first day of the week (0 for Sunday, 1 for Monday, 6 for Saturday).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`value-retrieval`,children:`Value Retrieval`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getYear(): number`}),` — Returns the full year.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMonth(): number`}),` — Returns the month (human-readable, from 1 to 12).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDay(): number`}),` — Returns the day of the month (1-31).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWeekday(): number`}),` — Returns the day of the week (0-6).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHour(): number`}),` — Returns the hours (0-23).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMinute(): number`}),` — Returns the minutes (0-59).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSecond(): number`}),` — Returns the seconds (0-59).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxDay(): number`}),` — Returns the number of the last day of the current month (28-31).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`value-setting`,children:`Value Setting`}),`
`,c.jsxs(n.p,{children:[`Allow for precise changes to date components. Methods (except `,c.jsx(n.code,{children:`setWatch`}),`) trigger the `,c.jsx(n.code,{children:`watch`}),` callback.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDate(value?: NumberOrStringOrDate): this`}),` — Completely overwrites the date.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setType(value: GeoDate): this`}),` — Sets the output type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHour24(value: boolean): this`}),` — Enables/disables the 24-hour format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCode(code?: string): this`}),` — Changes the locale code (defaults to `,c.jsx(n.code,{children:`Geo.getLocation()`}),`) and notifies the watcher.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setWatch(watch?: (date: Date, type: GeoDate, hour24: boolean) => void): this`}),` — Sets a callback function for data changes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setYear(value: number): this`}),` — Sets the year (clamps the day to the maximum days in the current month of the target year).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMonth(value: number): this`}),` — Sets the month (1-12, clamps the day to the maximum days in the target month).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDay(value: number): this`}),` — Sets the day of the month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHour(value: number): this`}),` — Sets the hours.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMinute(value: number): this`}),` — Sets the minutes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSecond(value: number): this`}),` — Sets the seconds.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`navigation-moving`,children:`Navigation (Moving)`}),`
`,c.jsxs(n.p,{children:[`Modify the current `,c.jsx(n.code,{children:`Datetime`}),` object.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByYear(value: number): this`}),` — Shift by the specified number of years.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByMonth(value: number): this`}),` — Shift by the number of months.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByDay(value: number): this`}),` — Shift by the number of days.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByHour(value: number): this`}),` — Shift by the number of hours.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveByMinute(value: number): this`}),` — Shift by the number of minutes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveBySecond(value: number): this`}),` — Shift by the number of seconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthFirst(): this`}),` — Move to January of the current year.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthLast(): this`}),` — Move to December of the current year.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthNext(): this`}),` — Move to the first day of the next month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveMonthPrevious(): this`}),` — Move to the first day of the previous month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayFirst(): this`}),` — Move to the first day of the current week.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayLast(): this`}),` — Move to the last day of the current week.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayFirstByMonth(): this`}),` — Move to the first day of the first week of the month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayLastByMonth(): this`}),` — Move to the last day of the last week of the current month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayNext(): this`}),` — Shift one week forward.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveWeekdayPrevious(): this`}),` — Shift one week backward.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayFirst(): this`}),` — Move to the first day of the current month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayLast(): this`}),` — Move to the last day of the current month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayNext(): this`}),` — Shift one day forward.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`moveDayPrevious(): this`}),` — Shift one day backward.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cloning`,children:`Cloning`}),`
`,c.jsx(n.p,{children:`Create copies of the data.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clone(): Date`}),` — Creates an independent copy of the native `,c.jsx(n.code,{children:`Date`}),` object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneClass(): Datetime`}),` — Creates a copy of the current `,c.jsx(n.code,{children:`Datetime`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthFirst(): Datetime`}),` — Copy with a move to January.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthLast(): Datetime`}),` — Copy with a move to December.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthNext(): Datetime`}),` — Copy with a move to the next month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneMonthPrevious(): Datetime`}),` — Copy with a move to the previous month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayFirst(): Datetime`}),` — Copy set to the beginning of the current week.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayLast(): Datetime`}),` — Copy set to the end of the current week.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayFirstByMonth(): Datetime`}),` — Copy to the beginning of the first week of the month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayLastByMonth(): Datetime`}),` — Copy to the end of the last week of the month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayNext(): Datetime`}),` — Copy with a shift of one week forward.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneWeekdayPrevious(): Datetime`}),` — Copy with a shift of one week backward.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayFirst(): Datetime`}),` — Copy to the first day of the current month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayLast(): Datetime`}),` — Copy to the last day of the current month.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayNext(): Datetime`}),` — Copy with a shift of one day forward.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cloneDayPrevious(): Datetime`}),` — Copy with a shift of one day backward.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`formatting-parts`,children:`Formatting Parts`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`localeToParts(type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions): Intl.DateTimeFormatPart[]`}),` — Returns localized date and time formatting parts.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`formatting-and-output`,children:`Formatting and Output`}),`
`,c.jsx(n.h3,{id:`locale`,children:c.jsx(n.code,{children:`locale`})}),`
`,c.jsx(n.p,{children:`Main method for obtaining a localized string.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — output format (taken from the instance settings by default).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.DateTimeFormatOptions`}),` — override display settings (e.g., month style).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — text representation of the date.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const dt = new Datetime('2024-03-15')
dt.locale('full') // e.g., "March 15, 2024"
dt.locale('date', { month: 'short' }) // e.g., "Mar 15, 2024"
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Additional formatting methods:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeYear(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeMonth(style?: 'long' | 'short' | 'narrow' | 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeDay(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeHour(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeMinute(style?: 'numeric' | '2-digit'): string`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`localeSecond(style?: 'numeric' | '2-digit'): string`})}),`
`]}),`
`,c.jsx(n.h3,{id:`standard`,children:c.jsx(n.code,{children:`standard`})}),`
`,c.jsxs(n.p,{children:[`Returns the date/time in standard ISO-like format according to the configured `,c.jsx(n.code,{children:`type`}),` (`,c.jsx(n.code,{children:`YYYY-MM-DDTHH:mm:ss±HH:mm`}),` for `,c.jsx(n.code,{children:`full`}),`/`,c.jsx(n.code,{children:`datetime`}),`, `,c.jsx(n.code,{children:`YYYY-MM-DD`}),` for `,c.jsx(n.code,{children:`date`}),`, `,c.jsx(n.code,{children:`HH:mm:ss±HH:mm`}),` for `,c.jsx(n.code,{children:`time`}),`, etc.), or an empty string `,c.jsx(n.code,{children:`''`}),` if the date is invalid.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeZone: boolean = true`}),` — whether to append time zone information (applicable to `,c.jsx(n.code,{children:`full`}),`, `,c.jsx(n.code,{children:`datetime`}),`, and `,c.jsx(n.code,{children:`time`}),` types).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const dt = new Datetime('2024-03-15T00:00:00', 'datetime')
dt.standard() // "2024-03-15T00:00:00+03:00"
dt.standard(false) // "2024-03-15T00:00:00"
`})}),`
`,c.jsx(n.h2,{id:`ssr-and-hydration`,children:`SSR and Hydration`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Warning (SSR):`}),` Creating a `,c.jsx(n.code,{children:`Datetime`}),` instance without a specific date (using the current time) for rendering in SSR may lead to hydration mismatches because the time or time zone on the server may differ from the time on the client.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`recommended-practices`,children:`Recommended Practices`}),`
`,c.jsxs(n.p,{children:[`When using `,c.jsx(n.code,{children:`Datetime`}),` in SSR environments:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Always provide specific dates`}),`: Pass explicit dates to the constructor instead of relying on the current time.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Use server-side date initialization`}),`: Initialize dates on the server with specific values to ensure consistency.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Client-side only for dynamic dates`}),`: For dates that need to show the current time, initialize them only on the client side (e.g., in `,c.jsx(n.code,{children:`useEffect`}),`).`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Consider timezone differences`}),`: Be aware that server and client timezones may differ, affecting date calculations and formatting.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`example-of-safe-ssr-usage`,children:`Example of Safe SSR Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// ✅ Good: Specific date for SSR
const serverDate = new Datetime('2024-03-15')

// ✅ Good: Initialize on client for current time
useEffect(() => {
  const now = new Datetime()
  setCurrentTime(now.locale('datetime'))
}, [])

// ❌ Avoid: Current time in SSR
const now = new Datetime() // May cause hydration mismatch
`})}),`
`,c.jsx(n.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(n.h3,{id:`working-with-intervals-and-navigation`,children:`Working with Intervals and Navigation`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Datetime } from '@dxtmisha/functional-basic'

// Get the last day of the current month
const lastDay = new Datetime().moveDayLast().getDay()

// Create a calendar grid (find the Monday of the first week of the month)
const startOfCalendar = new Datetime().moveWeekdayFirstByMonth()

// Calculate a date in a week at the same time
const nextWeek = new Datetime().moveByDay(7).locale('datetime')
`})}),`
`,c.jsx(n.h3,{id:`formatting-and-locales`,children:`Formatting and Locales`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const event = new Datetime('2024-12-31T23:59:59')

// English locale
event.setCode('en-US')
console.log(event.locale('full')) // "Tuesday, December 31, 2024"

// Vietnamese locale
event.setCode('vi-VN')
console.log(event.locale('full')) // "Thứ Ba, 31 tháng 12, 2024"

// Output only time
console.log(event.locale('time')) // "23:59:59"
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};