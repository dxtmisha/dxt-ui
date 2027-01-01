import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/DatetimeRef - Reactive Datetime Management`}),`
`,c.jsx(t.h1,{id:`datetimeref-class`,children:`DatetimeRef Class`}),`
`,c.jsxs(t.p,{children:[`Reactive wrapper around `,c.jsx(t.code,{children:`Datetime`}),`. It synchronizes input date refs with a working `,c.jsx(t.code,{children:`Date`}),`, exposes computed calendar fields, and refreshes those fields after mutations through `,c.jsx(t.code,{children:`getDatetime()`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Required date`}),` — accepts a date string, timestamp or `,c.jsx(t.code,{children:`Date`}),`, directly or as a ref.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Calendar fields`}),` — months are numbered from 1 to 12.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Formatting`}),` — localized and standard output are computed refs.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( date: RefOrNormal<NumberOrStringOrDate>, type: RefOrNormal<GeoDate> = 'date', code: RefOrNormal<string> = GeoRef.getLocation() )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: RefOrNormal<NumberOrStringOrDate>`}),` — Required input date, timestamp or date string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: RefOrNormal<GeoDate> = 'date'`}),` — Date output format; the constructor defaults to date.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: RefOrNormal<string> = GeoRef.getLocation()`}),` — Locale, country or language code; a ref is supported where declared.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[`The default locale tracks `,c.jsx(t.code,{children:`GeoRef.getLocation()`}),` reactively unless an explicit locale or locale ref is supplied. Input/type/locale watchers follow Vue scheduling; await `,c.jsx(t.code,{children:`nextTick()`}),` after updating those refs. Mutations through `,c.jsx(t.code,{children:`getDatetime()`}),` notify synchronously. Direct modification of `,c.jsx(t.code,{children:`type`}),` and `,c.jsx(t.code,{children:`code`}),` via `,c.jsx(t.code,{children:`getDatetime()`}),` (`,c.jsx(t.code,{children:`setType`}),`, `,c.jsx(t.code,{children:`setCode`}),`) is prohibited, as these values are managed by the wrapper and will be reset. Methods returning `,c.jsx(t.code,{children:`ComputedRef`}),` create a new `,c.jsx(t.code,{children:`computed`}),` instance on each call; declare and store them once (for example, in `,c.jsx(t.code,{children:`setup`}),`). `,c.jsx(t.code,{children:`getItem()`}),` retains the original input ref and is not rewritten by base-class mutations. Use an effect scope to dispose watchers. Assign a new `,c.jsx(t.code,{children:`Date`}),` to `,c.jsx(t.code,{children:`getDate().value`}),` or mutate through `,c.jsx(t.code,{children:`getDatetime()`}),`; native in-place `,c.jsx(t.code,{children:`Date`}),` changes do not trigger Vue by themselves.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DatetimeRef } from '@dxtmisha/functional'
import { effectScope, nextTick, ref } from 'vue'

const source = /*#__PURE__*/ ref('2024-02-29T12:00:00')
const code = /*#__PURE__*/ ref('en-US')
const scope = /*#__PURE__*/ effectScope()
const datetime = /*#__PURE__*/ scope.run(() => new DatetimeRef(source, 'date', code))
const formatted = /*#__PURE__*/ datetime?.locale()
source.value = '2025-01-01T00:00:00'
await nextTick()
code.value = 'vi-VN'
await nextTick()
scope.stop()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`underlying-state`,children:`Underlying state`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getItem(): Ref<NumberOrStringOrDate>`}),` — Returns the original input ref.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDate(): Ref<Date>`}),` — Returns the working Date ref synchronized with the base class.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDatetime(): Datetime`}),` — Returns the mutable base utility for calendar operations.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`calendar-fields`,children:`Calendar fields`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getYear(): ComputedRef<number>`}),` — Returns the full local year.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getMonth(): ComputedRef<number>`}),` — Returns the local month, numbered 1–12.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDay(): ComputedRef<number>`}),` — Returns the local day of the month.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getHour(): ComputedRef<number>`}),` — Returns the local hour, 0–23.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getMinute(): ComputedRef<number>`}),` — Returns local minutes, 0–59.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getSecond(): ComputedRef<number>`}),` — Returns local seconds, 0–59.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getMaxDay(): ComputedRef<number>`}),` — Returns the number of days in the current month, including leap years.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getHoursType(): ComputedRef<GeoHours>`}),` — Returns the locale clock format, `,c.jsx(t.code,{children:`12`}),` or `,c.jsx(t.code,{children:`24`}),` as a string.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFirstDayCode(): ComputedRef<GeoFirstDay>`}),` — Returns the locale first weekday code: Sunday is 0.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`formatting`,children:`Formatting`}),`
`,c.jsx(t.h4,{id:`locale`,children:c.jsx(t.code,{children:`locale`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`locale( type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(t.p,{children:`Returns localized output using the current format type unless an explicit type is supplied.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: GeoDate`}),` — Date output format; the constructor defaults to date.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Intl style or formatting options.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ datetime?.locale('date', 'long')
`})}),`
`,c.jsx(t.h4,{id:`standard`,children:c.jsx(t.code,{children:`standard`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`standard(timeZone = true): ComputedRef<string>`})}),`
`,c.jsxs(t.p,{children:[`Returns the base utility’s standard representation for the current type. `,c.jsx(t.code,{children:`timeZone`}),` controls timezone output where that format includes time.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeZone = true`}),` — Whether to include timezone information; defaults to true.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const standard = /*#__PURE__*/ datetime?.standard(false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};