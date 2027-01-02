import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoIntl - Internationalization (Intl)`}),`
`,c.jsx(t.h1,{id:`geointl-class`,children:`GeoIntl Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`GeoIntl`}),` class is a high-level, optimized wrapper over the native browser `,c.jsx(t.code,{children:`Intl`}),` API, designed specifically for seamless integration with `,c.jsx(t.code,{children:`Geo`}),` geolocation capabilities. It provides a unified, locale-aware interface for formatting numbers, currencies, units, dates, times, and geographic names, while automatically handling locale detection and instance management.`]}),`
`,c.jsxs(t.p,{children:[`The class implements a `,c.jsx(t.strong,{children:`Per-locale Singleton pattern`}),`, ensuring that only one instance is created and cached for each unique locale code, significantly reducing the overhead of repetitive `,c.jsx(t.code,{children:`Intl`}),` object construction.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instance Caching`}),` — Automatically manages and reuses instances based on the standard locale string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Formatting API`}),` — Simplifies complex `,c.jsx(t.code,{children:`Intl`}),` configurations into straightforward, high-level methods.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Adaptive Geolocation`}),` — Automatically pulls defaults from the global `,c.jsx(t.code,{children:`Geo`}),` state if no explicit locale is provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cultural Awareness`}),` — Correctly handles diverse naming conventions, calendar start days, and pluralization rules across different cultures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Error Handling`}),` — Formatting errors are silent by default. An explicitly attached error center must be shared at the application level.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Warning (Single Instance per Location):`}),` `,c.jsx(t.code,{children:`GeoIntl`}),` always creates and caches `,c.jsx(t.strong,{children:`only one object per standard location`}),` (`,c.jsx(t.code,{children:`location`}),`). Calling `,c.jsx(t.code,{children:`new GeoIntl(code)`}),` or `,c.jsx(t.code,{children:`GeoIntl.getInstance(code)`}),` for an already initialized location always returns the existing cached instance. As a result, the `,c.jsx(t.code,{children:`errorCenter`}),` constructor argument is only applied on the first instantiation for a given location, and `,c.jsx(t.code,{children:`setErrorCenter()`}),` modifies that shared locale instance globally (including across SSR requests for the same location).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`getinstance`,children:c.jsx(t.code,{children:`getInstance`})}),`
`,c.jsx(t.p,{children:`Retrieves a cached instance or creates a new one for the specified locale code.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — Standardized locale string (e.g., `,c.jsx(t.code,{children:`'en-US'`}),`, `,c.jsx(t.code,{children:`'ru-RU'`}),`). Defaults to `,c.jsx(t.code,{children:`Geo.getLocation()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`GeoIntl`}),` — The singleton instance for the requested locale.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

const intl = GeoIntl.getInstance('en-US')
const currentIntl = new GeoIntl() // Also uses the singleton cache internally
`})}),`
`,c.jsx(t.h3,{id:`seterrorcenter`,children:c.jsx(t.code,{children:`setErrorCenter`})}),`
`,c.jsxs(t.p,{children:[`Sets the `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` used to report formatting errors.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Warning for SSR.`}),` Do not pass a request-scoped center such as `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`. Requests using the same cached locale would report their errors to that center.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter?: ErrorCenterInstance`}),` — Error center instance (or `,c.jsx(t.code,{children:`undefined`}),` to disable error reporting).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — The current `,c.jsx(t.code,{children:`GeoIntl`}),` instance.`]}),`
`,c.jsxs(t.h3,{id:`setmaxitems-static`,children:[c.jsx(t.code,{children:`setMaxItems`}),` (Static)`]}),`
`,c.jsxs(t.p,{children:[`Sets the maximum number of cached entries for locations and `,c.jsx(t.code,{children:`GeoIntl`}),` instances (defaults to `,c.jsx(t.code,{children:`32`}),`). When the number of cached entries exceeds this limit, the corresponding cache is completely cleared.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number`}),` — Maximum number of cached entries (defaults to `,c.jsx(t.code,{children:`32`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

GeoIntl.setMaxItems(64)
`})}),`
`,c.jsx(t.h2,{id:`geographic--localization-methods`,children:`Geographic & Localization Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Returns the normalized standard locale string (e.g., `,c.jsx(t.code,{children:`'en-US'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstDay(): string`}),` — Returns the first day of the week specification for the locale (e.g., `,c.jsx(t.code,{children:`'Mo'`}),`, `,c.jsx(t.code,{children:`'Su'`}),`, `,c.jsx(t.code,{children:`'Sa'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`additional-methods`,children:`Additional Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`numberToParts(value, options?): Intl.NumberFormatPart[]`}),` — Localized number formatting parts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencySymbol(currency: string, currencyDisplay = 'symbol'): string`}),` — Currency symbol, or the currency code if there is none.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencyFractionDigits(currency: string): number`}),` — Maximum number of fraction digits of the currency (ISO 4217).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`percent(value, options?): string`}),` — Formats a number as a percentage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`percentBy100(value, options?): string`}),` — Formats a number as a percentage using the percent unit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dateToParts(value, type?, styleOptions?, hour24?): Intl.DateTimeFormatPart[]`}),` — Localized date and time formatting parts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`relativeByValue(value, unit, styleOptions?): string`}),` — Relative time for an already calculated value and unit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`weekday(value?, style?): string`}),` — Localized name of a day of the week.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isItem(code?: string): boolean`}),` — Checks whether an instance exists for the locale code.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`names--regions`,children:`Names & Regions`}),`
`,c.jsx(t.h3,{id:`display`,children:c.jsx(t.code,{children:`display`})}),`
`,c.jsxs(t.p,{children:[`Provides localized translations for languages, regions, and scripts using the `,c.jsx(t.code,{children:`Intl.DisplayNames`}),` engine.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — The identifier code (e.g., `,c.jsx(t.code,{children:`'fr'`}),`, `,c.jsx(t.code,{children:`'US'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeOptions?`}),` — A string representing the display type (`,c.jsx(t.code,{children:`'language'`}),`, `,c.jsx(t.code,{children:`'region'`}),`, `,c.jsx(t.code,{children:`'script'`}),`) or a full `,c.jsx(t.code,{children:`Intl.DisplayNamesOptions`}),` object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — The localized display name.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`intl.display('fr', 'language') // 'French'
intl.display('DE', 'region')   // 'Germany'
`})}),`
`,c.jsxs(t.h3,{id:`languagename--countryname`,children:[c.jsx(t.code,{children:`languageName`}),` / `,c.jsx(t.code,{children:`countryName`})]}),`
`,c.jsx(t.p,{children:`Shorthand methods for retrieving localized names for languages and countries.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — Language or country code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style?`}),` — Formatting style: `,c.jsx(t.code,{children:`'long'`}),`, `,c.jsx(t.code,{children:`'short'`}),`, or `,c.jsx(t.code,{children:`'narrow'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`fullname`,children:c.jsx(t.code,{children:`fullName`})}),`
`,c.jsxs(t.p,{children:[`Formats a person's full name according to the cultural conventions of the current locale. The component order (First-Middle-Last or Last-First-Middle) is determined by the `,c.jsx(t.code,{children:`nameFormat`}),` within the geographic data.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`last: string`}),` — Last name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first: string`}),` — First name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`surname?: string`}),` — Middle name or patronymic (optional).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`short?: boolean`}),` — If `,c.jsx(t.code,{children:`true`}),`, abbreviates names after the first to initials (e.g., `,c.jsx(t.code,{children:`Smith J. D.`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h2,{id:`numeric-formatting`,children:`Numeric Formatting`}),`
`,c.jsx(t.h3,{id:`number`,children:c.jsx(t.code,{children:`number`})}),`
`,c.jsxs(t.p,{children:[`Formats a number using the `,c.jsx(t.code,{children:`Intl.NumberFormat`}),` capabilities.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — The numeric value to format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.NumberFormatOptions`}),` — Configuration for decimal places, grouping, etc.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`currency`,children:c.jsx(t.code,{children:`currency`})}),`
`,c.jsx(t.p,{children:`Specialized monetary formatter with automatic symbol placement.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Amount. Also parses strings with currency suffixes (e.g., `,c.jsx(t.code,{children:`'100 USD'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`currencyOptions?: string | Intl.NumberFormatOptions`}),` — Currency code (`,c.jsx(t.code,{children:`'USD'`}),`) or detailed formatting options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`numberOnly?: boolean`}),` — If `,c.jsx(t.code,{children:`true`}),`, returns only the formatted digits without the currency symbol.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`intl.currency(1500, 'USD') // '$1,500.00'
intl.currency('1500 EUR')  // '€1,500.00'
`})}),`
`,c.jsxs(t.h3,{id:`unit--sizefile`,children:[c.jsx(t.code,{children:`unit`}),` / `,c.jsx(t.code,{children:`sizeFile`})]}),`
`,c.jsxs(t.p,{children:[`Formats numbers with units of measurement. `,c.jsx(t.code,{children:`sizeFile`}),` provides recursive scaling for byte values (automatically switching to KB, MB, GB).`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Parameters (`,c.jsx(t.code,{children:`sizeFile`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — Size in bytes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unitOptions?`}),` — Starting unit (defaults to `,c.jsx(t.code,{children:`'byte'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`plural`,children:c.jsx(t.code,{children:`plural`})}),`
`,c.jsx(t.p,{children:`Applies locale-sensitive pluralization rules.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrString`}),` — The count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`words: string`}),` — Pipe-separated forms: `,c.jsx(t.code,{children:`one|two|few|many|other|zero`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?`}),` — `,c.jsx(t.code,{children:`Intl.PluralRulesOptions`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — Formatted number followed by the correct word form.`]}),`
`,c.jsx(t.h3,{id:`list`,children:c.jsx(t.code,{children:`list`})}),`
`,c.jsxs(t.p,{children:[`Joins items into a list by the rules of the locale using `,c.jsx(t.code,{children:`Intl.ListFormat`}),`. When `,c.jsx(t.code,{children:`Intl`}),` is unavailable or fails, the items are joined with a comma.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`list( values: readonly string[], options?: Intl.ListFormatOptions ): string`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`intl.list(['A', 'B', 'C']) // 'A, B, and C' for en-US
intl.list(['A', 'B'], { type: 'disjunction' }) // 'A or B'
`})}),`
`,c.jsx(t.h2,{id:`dates--time`,children:`Dates & Time`}),`
`,c.jsxs(t.h3,{id:`date--time`,children:[c.jsx(t.code,{children:`date`}),` / `,c.jsx(t.code,{children:`time`})]}),`
`,c.jsxs(t.p,{children:[`Main date formatting engine providing localized representations based on predefined `,c.jsx(t.code,{children:`GeoDate`}),` presets.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrStringOrDate`}),` — The date input.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — Preset identifier: `,c.jsx(t.code,{children:`'date'`}),`, `,c.jsx(t.code,{children:`'time'`}),`, `,c.jsx(t.code,{children:`'datetime'`}),`, `,c.jsx(t.code,{children:`'full'`}),`, etc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?`}),` — Custom `,c.jsx(t.code,{children:`Intl.DateTimeFormatOptions`}),` or a month style string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hour24?: boolean`}),` — Forces 24-hour time representation.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsxs(t.h3,{id:`months--weekdays`,children:[c.jsx(t.code,{children:`months`}),` / `,c.jsx(t.code,{children:`weekdays`})]}),`
`,c.jsx(t.p,{children:`Returns arrays of localized labels for months or days, ideal for populating UI selection components.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ItemValue<number | undefined>[]`}),` — Array of objects with `,c.jsx(t.code,{children:`label`}),` and `,c.jsx(t.code,{children:`value`}),` fields.`]}),`
`,c.jsx(t.h3,{id:`hourstype`,children:c.jsx(t.code,{children:`hoursType`})}),`
`,c.jsx(t.p,{children:`Determines the default clock format (12-hour or 24-hour) for the current locale.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`GeoHours`}),` (`,c.jsx(t.code,{children:`'12'`}),` or `,c.jsx(t.code,{children:`'24'`}),`)`]}),`
`,c.jsx(t.h2,{id:`relative-time`,children:`Relative Time`}),`
`,c.jsx(t.h3,{id:`relative`,children:c.jsx(t.code,{children:`relative`})}),`
`,c.jsx(t.p,{children:`Calculates and formats the relative time difference from a reference point (now), automatically selecting the most appropriate time unit.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: NumberOrStringOrDate`}),` — The past or future date.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?`}),` — Formatting style (e.g., `,c.jsx(t.code,{children:`'long'`}),`, `,c.jsx(t.code,{children:`'short'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`todayValue?: Date`}),` — Explicit reference point (defaults to `,c.jsx(t.code,{children:`new Date()`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` (e.g., `,c.jsx(t.code,{children:`'2 hours ago'`}),`, `,c.jsx(t.code,{children:`'in 3 days'`}),`)`]}),`
`,c.jsx(t.h3,{id:`relativelimit`,children:c.jsx(t.code,{children:`relativeLimit`})}),`
`,c.jsxs(t.p,{children:[`Conditional formatter that bridge relative and absolute time. If the date is within a certain `,c.jsx(t.code,{children:`limit`}),` of days, it returns relative time; otherwise, it switches to a standard absolute date format.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h2,{id:`sorting`,children:`Sorting`}),`
`,c.jsx(t.h3,{id:`sort`,children:c.jsx(t.code,{children:`sort`})}),`
`,c.jsxs(t.p,{children:[`Sorts an array of elements using locale-sensitive comparison via `,c.jsx(t.code,{children:`Intl.Collator`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: T[]`}),` — The target array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compareFn?`}),` — An optional transformation function to extract sort keys from complex objects.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`T[]`}),` — The sorted array.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`intl.sort(['banana', 'apple', 'cherry'])
// ['apple', 'banana', 'cherry']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};