import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoIntl - Internationalization (Intl)`}),`
`,c.jsx(n.h1,{id:`geointl-class`,children:`GeoIntl Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`GeoIntl`}),` class is a high-level, optimized wrapper over the native browser `,c.jsx(n.code,{children:`Intl`}),` API, designed specifically for seamless integration with `,c.jsx(n.code,{children:`Geo`}),` geolocation capabilities. It provides a unified, locale-aware interface for formatting numbers, currencies, units, dates, times, and geographic names, while automatically handling locale detection and instance management.`]}),`
`,c.jsxs(n.p,{children:[`The class implements a `,c.jsx(n.strong,{children:`Per-locale Singleton pattern`}),`, ensuring that only one instance is created and cached for each unique locale code, significantly reducing the overhead of repetitive `,c.jsx(n.code,{children:`Intl`}),` object construction.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Instance Caching`}),` — Automatically manages and reuses instances based on the standard locale string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Formatting API`}),` — Simplifies complex `,c.jsx(n.code,{children:`Intl`}),` configurations into straightforward, high-level methods.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Adaptive Geolocation`}),` — Automatically pulls defaults from the global `,c.jsx(n.code,{children:`Geo`}),` state if no explicit locale is provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cultural Awareness`}),` — Correctly handles diverse naming conventions, calendar start days, and pluralization rules across different cultures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Error Handling`}),` — Formatting errors are silent by default. An explicitly attached error center must be shared at the application level.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Warning (Single Instance per Location):`}),` `,c.jsx(n.code,{children:`GeoIntl`}),` always creates and caches `,c.jsx(n.strong,{children:`only one object per standard location`}),` (`,c.jsx(n.code,{children:`location`}),`). Calling `,c.jsx(n.code,{children:`new GeoIntl(code)`}),` or `,c.jsx(n.code,{children:`GeoIntl.getInstance(code)`}),` for an already initialized location always returns the existing cached instance. As a result, the `,c.jsx(n.code,{children:`errorCenter`}),` constructor argument is only applied on the first instantiation for a given location, and `,c.jsx(n.code,{children:`setErrorCenter()`}),` modifies that shared locale instance globally (including across SSR requests for the same location).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`getinstance`,children:c.jsx(n.code,{children:`getInstance`})}),`
`,c.jsx(n.p,{children:`Retrieves a cached instance or creates a new one for the specified locale code.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — Standardized locale string (e.g., `,c.jsx(n.code,{children:`'en-US'`}),`, `,c.jsx(n.code,{children:`'ru-RU'`}),`). Defaults to `,c.jsx(n.code,{children:`Geo.getLocation()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`GeoIntl`}),` — The singleton instance for the requested locale.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

const intl = GeoIntl.getInstance('en-US')
const currentIntl = new GeoIntl() // Also uses the singleton cache internally
`})}),`
`,c.jsx(n.h3,{id:`seterrorcenter`,children:c.jsx(n.code,{children:`setErrorCenter`})}),`
`,c.jsxs(n.p,{children:[`Sets the `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` used to report formatting errors.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Warning for SSR.`}),` Do not pass a request-scoped center such as `,c.jsx(n.code,{children:`ErrorCenter.getItem()`}),`. Requests using the same cached locale would report their errors to that center.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenter?: ErrorCenterInstance`}),` — Error center instance (or `,c.jsx(n.code,{children:`undefined`}),` to disable error reporting).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — The current `,c.jsx(n.code,{children:`GeoIntl`}),` instance.`]}),`
`,c.jsxs(n.h3,{id:`setmaxitems-static`,children:[c.jsx(n.code,{children:`setMaxItems`}),` (Static)`]}),`
`,c.jsxs(n.p,{children:[`Sets the maximum number of cached entries for locations and `,c.jsx(n.code,{children:`GeoIntl`}),` instances (defaults to `,c.jsx(n.code,{children:`32`}),`). When the number of cached entries exceeds this limit, the corresponding cache is completely cleared.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: number`}),` — Maximum number of cached entries (defaults to `,c.jsx(n.code,{children:`32`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

GeoIntl.setMaxItems(64)
`})}),`
`,c.jsx(n.h2,{id:`geographic--localization-methods`,children:`Geographic & Localization Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Returns the normalized standard locale string (e.g., `,c.jsx(n.code,{children:`'en-US'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstDay(): string`}),` — Returns the first day of the week specification for the locale (e.g., `,c.jsx(n.code,{children:`'Mo'`}),`, `,c.jsx(n.code,{children:`'Su'`}),`, `,c.jsx(n.code,{children:`'Sa'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`additional-methods`,children:`Additional Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`numberToParts(value, options?): Intl.NumberFormatPart[]`}),` — Localized number formatting parts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencySymbol(currency: string, currencyDisplay = 'symbol'): string`}),` — Currency symbol, or the currency code if there is none.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencyFractionDigits(currency: string): number`}),` — Maximum number of fraction digits of the currency (ISO 4217).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`percent(value, options?): string`}),` — Formats a number as a percentage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`percentBy100(value, options?): string`}),` — Formats a number as a percentage using the percent unit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dateToParts(value, type?, styleOptions?, hour24?): Intl.DateTimeFormatPart[]`}),` — Localized date and time formatting parts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relativeByValue(value, unit, styleOptions?): string`}),` — Relative time for an already calculated value and unit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`weekday(value?, style?): string`}),` — Localized name of a day of the week.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isItem(code?: string): boolean`}),` — Checks whether an instance exists for the locale code.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`names--regions`,children:`Names & Regions`}),`
`,c.jsx(n.h3,{id:`display`,children:c.jsx(n.code,{children:`display`})}),`
`,c.jsxs(n.p,{children:[`Provides localized translations for languages, regions, and scripts using the `,c.jsx(n.code,{children:`Intl.DisplayNames`}),` engine.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string`}),` — The identifier code (e.g., `,c.jsx(n.code,{children:`'fr'`}),`, `,c.jsx(n.code,{children:`'US'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeOptions?`}),` — A string representing the display type (`,c.jsx(n.code,{children:`'language'`}),`, `,c.jsx(n.code,{children:`'region'`}),`, `,c.jsx(n.code,{children:`'script'`}),`) or a full `,c.jsx(n.code,{children:`Intl.DisplayNamesOptions`}),` object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — The localized display name.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`intl.display('fr', 'language') // 'French'
intl.display('DE', 'region')   // 'Germany'
`})}),`
`,c.jsxs(n.h3,{id:`languagename--countryname`,children:[c.jsx(n.code,{children:`languageName`}),` / `,c.jsx(n.code,{children:`countryName`})]}),`
`,c.jsx(n.p,{children:`Shorthand methods for retrieving localized names for languages and countries.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string`}),` — Language or country code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style?`}),` — Formatting style: `,c.jsx(n.code,{children:`'long'`}),`, `,c.jsx(n.code,{children:`'short'`}),`, or `,c.jsx(n.code,{children:`'narrow'`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`fullname`,children:c.jsx(n.code,{children:`fullName`})}),`
`,c.jsxs(n.p,{children:[`Formats a person's full name according to the cultural conventions of the current locale. The component order (First-Middle-Last or Last-First-Middle) is determined by the `,c.jsx(n.code,{children:`nameFormat`}),` within the geographic data.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`last: string`}),` — Last name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first: string`}),` — First name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`surname?: string`}),` — Middle name or patronymic (optional).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`short?: boolean`}),` — If `,c.jsx(n.code,{children:`true`}),`, abbreviates names after the first to initials (e.g., `,c.jsx(n.code,{children:`Smith J. D.`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h2,{id:`numeric-formatting`,children:`Numeric Formatting`}),`
`,c.jsx(n.h3,{id:`number`,children:c.jsx(n.code,{children:`number`})}),`
`,c.jsxs(n.p,{children:[`Formats a number using the `,c.jsx(n.code,{children:`Intl.NumberFormat`}),` capabilities.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrString`}),` — The numeric value to format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Configuration for decimal places, grouping, etc.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`currency`,children:c.jsx(n.code,{children:`currency`})}),`
`,c.jsx(n.p,{children:`Specialized monetary formatter with automatic symbol placement.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrString`}),` — Amount. Also parses strings with currency suffixes (e.g., `,c.jsx(n.code,{children:`'100 USD'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencyOptions?: string | Intl.NumberFormatOptions`}),` — Currency code (`,c.jsx(n.code,{children:`'USD'`}),`) or detailed formatting options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`numberOnly?: boolean`}),` — If `,c.jsx(n.code,{children:`true`}),`, returns only the formatted digits without the currency symbol.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`intl.currency(1500, 'USD') // '$1,500.00'
intl.currency('1500 EUR')  // '€1,500.00'
`})}),`
`,c.jsxs(n.h3,{id:`unit--sizefile`,children:[c.jsx(n.code,{children:`unit`}),` / `,c.jsx(n.code,{children:`sizeFile`})]}),`
`,c.jsxs(n.p,{children:[`Formats numbers with units of measurement. `,c.jsx(n.code,{children:`sizeFile`}),` provides recursive scaling for byte values (automatically switching to KB, MB, GB).`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Parameters (`,c.jsx(n.code,{children:`sizeFile`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrString`}),` — Size in bytes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unitOptions?`}),` — Starting unit (defaults to `,c.jsx(n.code,{children:`'byte'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`plural`,children:c.jsx(n.code,{children:`plural`})}),`
`,c.jsx(n.p,{children:`Applies locale-sensitive pluralization rules.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrString`}),` — The count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`words: string`}),` — Pipe-separated forms: `,c.jsx(n.code,{children:`one|two|few|many|other|zero`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?`}),` — `,c.jsx(n.code,{children:`Intl.PluralRulesOptions`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — Formatted number followed by the correct word form.`]}),`
`,c.jsx(n.h3,{id:`list`,children:c.jsx(n.code,{children:`list`})}),`
`,c.jsxs(n.p,{children:[`Joins items into a list by the rules of the locale using `,c.jsx(n.code,{children:`Intl.ListFormat`}),`. When `,c.jsx(n.code,{children:`Intl`}),` is unavailable or fails, the items are joined with a comma.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`list( values: readonly string[], options?: Intl.ListFormatOptions ): string`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`intl.list(['A', 'B', 'C']) // 'A, B, and C' for en-US
intl.list(['A', 'B'], { type: 'disjunction' }) // 'A or B'
`})}),`
`,c.jsx(n.h2,{id:`dates--time`,children:`Dates & Time`}),`
`,c.jsxs(n.h3,{id:`date--time`,children:[c.jsx(n.code,{children:`date`}),` / `,c.jsx(n.code,{children:`time`})]}),`
`,c.jsxs(n.p,{children:[`Main date formatting engine providing localized representations based on predefined `,c.jsx(n.code,{children:`GeoDate`}),` presets.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrStringOrDate`}),` — The date input.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Preset identifier: `,c.jsx(n.code,{children:`'date'`}),`, `,c.jsx(n.code,{children:`'time'`}),`, `,c.jsx(n.code,{children:`'datetime'`}),`, `,c.jsx(n.code,{children:`'full'`}),`, etc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?`}),` — Custom `,c.jsx(n.code,{children:`Intl.DateTimeFormatOptions`}),` or a month style string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — Forces 24-hour time representation.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsxs(n.h3,{id:`months--weekdays`,children:[c.jsx(n.code,{children:`months`}),` / `,c.jsx(n.code,{children:`weekdays`})]}),`
`,c.jsx(n.p,{children:`Returns arrays of localized labels for months or days, ideal for populating UI selection components.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ItemValue<number | undefined>[]`}),` — Array of objects with `,c.jsx(n.code,{children:`label`}),` and `,c.jsx(n.code,{children:`value`}),` fields.`]}),`
`,c.jsx(n.h3,{id:`hourstype`,children:c.jsx(n.code,{children:`hoursType`})}),`
`,c.jsx(n.p,{children:`Determines the default clock format (12-hour or 24-hour) for the current locale.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`GeoHours`}),` (`,c.jsx(n.code,{children:`'12'`}),` or `,c.jsx(n.code,{children:`'24'`}),`)`]}),`
`,c.jsx(n.h2,{id:`relative-time`,children:`Relative Time`}),`
`,c.jsx(n.h3,{id:`relative`,children:c.jsx(n.code,{children:`relative`})}),`
`,c.jsx(n.p,{children:`Calculates and formats the relative time difference from a reference point (now), automatically selecting the most appropriate time unit.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: NumberOrStringOrDate`}),` — The past or future date.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?`}),` — Formatting style (e.g., `,c.jsx(n.code,{children:`'long'`}),`, `,c.jsx(n.code,{children:`'short'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`todayValue?: Date`}),` — Explicit reference point (defaults to `,c.jsx(n.code,{children:`new Date()`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` (e.g., `,c.jsx(n.code,{children:`'2 hours ago'`}),`, `,c.jsx(n.code,{children:`'in 3 days'`}),`)`]}),`
`,c.jsx(n.h3,{id:`relativelimit`,children:c.jsx(n.code,{children:`relativeLimit`})}),`
`,c.jsxs(n.p,{children:[`Conditional formatter that bridge relative and absolute time. If the date is within a certain `,c.jsx(n.code,{children:`limit`}),` of days, it returns relative time; otherwise, it switches to a standard absolute date format.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h2,{id:`sorting`,children:`Sorting`}),`
`,c.jsx(n.h3,{id:`sort`,children:c.jsx(n.code,{children:`sort`})}),`
`,c.jsxs(n.p,{children:[`Sorts an array of elements using locale-sensitive comparison via `,c.jsx(n.code,{children:`Intl.Collator`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: T[]`}),` — The target array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compareFn?`}),` — An optional transformation function to extract sort keys from complex objects.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`T[]`}),` — The sorted array.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`intl.sort(['banana', 'apple', 'cherry'])
// ['apple', 'banana', 'cherry']
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};