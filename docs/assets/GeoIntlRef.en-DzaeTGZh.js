import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/GeoIntlRef - Reactive Number and Date Formatting`}),`
`,c.jsx(n.h1,{id:`geointlref-class`,children:`GeoIntlRef Class`}),`
`,c.jsxs(n.p,{children:[`Reactive `,c.jsx(n.code,{children:`GeoIntl`}),` facade for numbers, money, dates, names and locale-aware sorting. Methods return computed refs that track supported value refs and the explicit locale or `,c.jsx(n.code,{children:`GeoRef`}),` fallback. Use the nonreactive GeoIntl class when computed updates are unnecessary.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Saved computations`}),` — read results through `,c.jsx(n.code,{children:`.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intl integration`}),` — number, date, display-name and relative-time options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Immutable sorting`}),` — input arrays are copied.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(code?: RefOrNormal<string | undefined>)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Locale, country or language code; a ref is supported where declared.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`Use plain `,c.jsx(n.code,{children:`GeoIntl`}),` when reactivity is unnecessary. `,c.jsx(n.code,{children:`RefOrNormal<T>`}),` accepts a value or Vue ref/computed, not a getter function. Options are ordinary objects unless their signature explicitly uses `,c.jsx(n.code,{children:`RefOrNormal`}),`. Relative results are computed when dependencies change; they do not run a timer. Supply `,c.jsx(n.code,{children:`todayValue`}),` for a fixed reference date. Month and weekday lists start with `,c.jsx(n.code,{children:`{ label: "", value: undefined }`}),`; months then use 1–12 and weekdays use native day codes in locale order. File-size unit promotion occurs above 1024, not at 1024. Numeric formatting delegates coercion and fallback behavior to `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoIntlRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const locale = /*#__PURE__*/ ref('en-US')
const amount = /*#__PURE__*/ ref(0)
const formatter = /*#__PURE__*/ new GeoIntlRef(locale)
const formatted = /*#__PURE__*/ formatter.currency(amount, ref('USD'))
amount.value = 1234.5
locale.value = 'vi-VN'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`display-names`,children:`Display names`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`display( value?: RefOrNormal<string | undefined>, typeOptions?: Intl.DisplayNamesOptions['type'] | Intl.DisplayNamesOptions ): ComputedRef<string>`}),` — Returns a localized display name for the requested Intl type.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`languageName( value?: RefOrNormal<string | undefined>, style?: Intl.RelativeTimeFormatStyle ): ComputedRef<string>`}),` — Returns the localized language name.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`countryName( value?: RefOrNormal<string | undefined>, style?: Intl.RelativeTimeFormatStyle ): ComputedRef<string>`}),` — Returns the localized region name.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`numbers`,children:`Numbers`}),`
`,c.jsx(n.h4,{id:`number`,children:c.jsx(n.code,{children:`number`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`number( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Formats a numeric value or numeric string using locale rules and number options.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Configuration options.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const number = /*#__PURE__*/ formatter.number(amount, { maximumFractionDigits: 2 })
`})}),`
`,c.jsx(n.h4,{id:`percent`,children:c.jsx(n.code,{children:`percent`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`percent( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Formats a ratio as a percentage: 0.25 becomes 25%.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Configuration options.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const percent = /*#__PURE__*/ formatter.percent(0.25)
`})}),`
`,c.jsx(n.h4,{id:`percentby100`,children:c.jsx(n.code,{children:`percentBy100`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`percentBy100( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Divides by 100 before percentage formatting: 25 becomes 25%.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Configuration options.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const percent = /*#__PURE__*/ formatter.percentBy100(25)
`})}),`
`,c.jsx(n.h4,{id:`plural`,children:c.jsx(n.code,{children:`plural`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`plural( value: RefOrNormal<NumberOrString>, words: string, options?: Intl.PluralRulesOptions, optionsNumber?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Selects a plural word form and formats its count. Pass pipe-separated word variants supported by `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`words: string`}),` — Pipe-separated plural word forms.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.PluralRulesOptions`}),` — Configuration options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`optionsNumber?: Intl.NumberFormatOptions`}),` — Number formatting options for the count.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const label = /*#__PURE__*/ formatter.plural(amount, 'item|items')
`})}),`
`,c.jsx(n.h4,{id:`list`,children:c.jsx(n.code,{children:`list`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`list( values: RefOrNormal<readonly string[]>, options?: Intl.ListFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Joins items into a list by the rules of the locale.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const names = ref(['Hanoi', 'Hue'])
const label = /*#__PURE__*/ formatter.list(names, { type: 'conjunction' })
`})}),`
`,c.jsx(n.h3,{id:`decimal-separator`,children:`Decimal separator`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`decimal(): ComputedRef<string>`}),` — Returns the locale decimal separator.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`money-and-units`,children:`Money and units`}),`
`,c.jsx(n.h4,{id:`currency`,children:c.jsx(n.code,{children:`currency`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`currency( value: RefOrNormal<NumberOrString>, currencyOptions?: RefOrNormal<string | Intl.NumberFormatOptions | undefined>, numberOnly = false ): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Formats money with a currency code or reactive option object. `,c.jsx(n.code,{children:`numberOnly`}),` omits the currency representation.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencyOptions?: RefOrNormal<string | Intl.NumberFormatOptions | undefined>`}),` — Currency code or Intl number options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`numberOnly = false`}),` — Omit the currency representation; defaults to false.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const money = /*#__PURE__*/ formatter.currency(amount, ref('USD'), false)
`})}),`
`,c.jsx(n.h4,{id:`unit`,children:c.jsx(n.code,{children:`unit`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`unit( value: RefOrNormal<NumberOrString>, unitOptions?: string | Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Formats a numeric value with an Intl unit; it does not perform regional unit conversion.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unitOptions?: string | Intl.NumberFormatOptions`}),` — Unit identifier or Intl number options.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const distance = /*#__PURE__*/ formatter.unit(amount, 'meter')
`})}),`
`,c.jsx(n.h4,{id:`sizefile`,children:c.jsx(n.code,{children:`sizeFile`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`sizeFile( value: RefOrNormal<NumberOrString>, unitOptions: 'byte' | 'kilobyte' | 'megabyte' | 'gigabyte' | 'terabyte' | 'petabyte' | Intl.NumberFormatOptions = 'byte' ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Formats a file size starting with the supplied unit. String units are promoted when the value exceeds 1024; an options object is passed to unit formatting.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unitOptions: 'byte'     | 'kilobyte'     | 'megabyte'     | 'gigabyte'     | 'terabyte'     | 'petabyte'     | Intl.NumberFormatOptions = 'byte'`}),` — Unit identifier or Intl number options.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const size = /*#__PURE__*/ formatter.sizeFile(2048, 'byte')
`})}),`
`,c.jsx(n.h3,{id:`currency-symbols`,children:`Currency symbols`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`currencySymbol( currency: RefOrNormal<string>, currencyDisplay: keyof Intl.NumberFormatOptionsCurrencyDisplayRegistry = 'symbol' ): ComputedRef<string>`}),` — Returns the requested currency representation, falling back to its code.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`date-formatting`,children:`Date formatting`}),`
`,c.jsx(n.h4,{id:`date`,children:c.jsx(n.code,{children:`date`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`date( value: RefOrNormal<NumberOrStringOrDate>, type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, hour24?: boolean ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Formats a date with a Geo format type, date options and an optional 24-hour clock override.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrStringOrDate>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Output format or event type(s), according to the signature.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Intl style or formatting options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — Whether to use a 24-hour clock.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const date = /*#__PURE__*/ formatter.date(ref('2025-01-01'), 'date', 'long')
`})}),`
`,c.jsx(n.h3,{id:`calendar-names-and-time`,children:`Calendar names and time`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`month( value?: RefOrNormal<NumberOrStringOrDate | undefined>, style?: Intl.DateTimeFormatOptions['month'] ): ComputedRef<string>`}),` — Returns the month name for the supplied date.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`months( style?: Intl.DateTimeFormatOptions['month'] ): ComputedRef<ItemValue<number | undefined>[]>`}),` — Returns the placeholder followed by 12 month entries numbered 1–12.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`weekday( value?: RefOrNormal<NumberOrStringOrDate | undefined>, style?: Intl.DateTimeFormatOptions['weekday'] ): ComputedRef<string>`}),` — Returns the weekday name for the supplied date.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`weekdays( style?: Intl.DateTimeFormatOptions['weekday'] ): ComputedRef<ItemValue<number | undefined>[]>`}),` — Returns the placeholder followed by seven weekday entries in locale order.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`time(value: RefOrNormal<NumberOrStringOrDate>): ComputedRef<string>`}),` — Formats the supplied date as local time.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`relative-time`,children:`Relative time`}),`
`,c.jsx(n.h4,{id:`relative`,children:c.jsx(n.code,{children:`relative`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`relative( value: RefOrNormal<NumberOrStringOrDate>, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, todayValue?: Date ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Formats a date relative to the reference date using GeoIntl’s unit selection.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrStringOrDate>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions`}),` — Intl style or formatting options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`todayValue?: Date`}),` — Reference date; omitted values use the current date when evaluated.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const relative = /*#__PURE__*/ formatter.relative('2025-01-03', 'long', new Date(2025, 0, 1))
`})}),`
`,c.jsx(n.h4,{id:`relativelimit`,children:c.jsx(n.code,{children:`relativeLimit`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`relativeLimit( value: RefOrNormal<NumberOrStringOrDate>, limit: number, todayValue?: Date, relativeOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, dateOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, type?: GeoDate, hour24?: boolean ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Uses relative formatting inside the inclusive ±limit-day interval. Outside that interval, delegates to date formatting with all supplied date options.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrStringOrDate>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit: number`}),` — Inclusive relative-time limit in days.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`todayValue?: Date`}),` — Reference date; omitted values use the current date when evaluated.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relativeOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions`}),` — Relative-time style or Intl options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dateOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Date style or Intl date options for values outside the limit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Output format or event type(s), according to the signature.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hour24?: boolean`}),` — Whether to use a 24-hour clock.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const label = /*#__PURE__*/ formatter.relativeLimit('2025-01-05', 2, new Date(2025, 0, 1), 'long', 'long', 'date', true)
`})}),`
`,c.jsx(n.h4,{id:`relativebyvalue`,children:c.jsx(n.code,{children:`relativeByValue`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`relativeByValue( value: RefOrNormal<NumberOrString>, unit: Intl.RelativeTimeFormatUnit, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Formats an explicit signed interval using the supplied relative-time unit.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Value to format; a ref is supported where declared.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit: Intl.RelativeTimeFormatUnit`}),` — Unit identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions`}),` — Intl style or formatting options.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const relative = /*#__PURE__*/ formatter.relativeByValue(-5, 'minute')
`})}),`
`,c.jsx(n.h3,{id:`locale-sorting`,children:`Locale sorting`}),`
`,c.jsx(n.h4,{id:`sort`,children:c.jsx(n.code,{children:`sort`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`sort<T>( data: RefOrNormal<T[]>, compareFn: (a: T, b: T) => [string, string] = (a, b) => [a as string, b as string] ): ComputedRef<T[]>`})}),`
`,c.jsx(n.p,{children:`Returns a sorted copy using locale collation. For object arrays, provide a mapper returning the two comparison strings.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: RefOrNormal<T[]>`}),` — Input array; it is not mutated.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compareFn: (a: T, b: T) => [string, string] = (a, b) => [a as string, b as string]`}),` — Maps two entries to the two strings compared by Intl.Collator.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<T[]>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const sorted = /*#__PURE__*/ formatter.sort(ref([{ label: 'café' }, { label: 'apple' }]), (first, second) => [first.label, second.label])
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};