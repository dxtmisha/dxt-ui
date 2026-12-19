import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/DatetimeRef - Reactive Datetime Management`}),`
`,c.jsx(n.h1,{id:`datetimeref-class`,children:`DatetimeRef Class`}),`
`,c.jsxs(n.p,{children:[`Reactive wrapper around `,c.jsx(n.code,{children:`Datetime`}),`. It synchronizes input date refs with a working `,c.jsx(n.code,{children:`Date`}),`, exposes computed calendar fields, and refreshes those fields after mutations through `,c.jsx(n.code,{children:`getDatetime()`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Required date`}),` — accepts a date string, timestamp or `,c.jsx(n.code,{children:`Date`}),`, directly or as a ref.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Calendar fields`}),` — months are numbered from 1 to 12.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Formatting`}),` — localized and standard output are computed refs.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( date: RefOrNormal<NumberOrStringOrDate>, type: RefOrNormal<GeoDate> = 'date', code: RefOrNormal<string> = GeoRef.getLocation() )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: RefOrNormal<NumberOrStringOrDate>`}),` — Required input date, timestamp or date string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: RefOrNormal<GeoDate> = 'date'`}),` — Date output format; the constructor defaults to date.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: RefOrNormal<string> = GeoRef.getLocation()`}),` — Locale, country or language code; a ref is supported where declared.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`The default locale tracks `,c.jsx(n.code,{children:`GeoRef.getLocation()`}),` reactively unless an explicit locale or locale ref is supplied. Input/type/locale watchers follow Vue scheduling; await `,c.jsx(n.code,{children:`nextTick()`}),` after updating those refs. Mutations through `,c.jsx(n.code,{children:`getDatetime()`}),` notify synchronously. Direct modification of `,c.jsx(n.code,{children:`type`}),` and `,c.jsx(n.code,{children:`code`}),` via `,c.jsx(n.code,{children:`getDatetime()`}),` (`,c.jsx(n.code,{children:`setType`}),`, `,c.jsx(n.code,{children:`setCode`}),`) is prohibited, as these values are managed by the wrapper and will be reset. Methods returning `,c.jsx(n.code,{children:`ComputedRef`}),` create a new `,c.jsx(n.code,{children:`computed`}),` instance on each call; declare and store them once (for example, in `,c.jsx(n.code,{children:`setup`}),`). `,c.jsx(n.code,{children:`getItem()`}),` retains the original input ref and is not rewritten by base-class mutations. Use an effect scope to dispose watchers. Assign a new `,c.jsx(n.code,{children:`Date`}),` to `,c.jsx(n.code,{children:`getDate().value`}),` or mutate through `,c.jsx(n.code,{children:`getDatetime()`}),`; native in-place `,c.jsx(n.code,{children:`Date`}),` changes do not trigger Vue by themselves.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DatetimeRef } from '@dxtmisha/functional'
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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`underlying-state`,children:`Underlying state`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getItem(): Ref<NumberOrStringOrDate>`}),` — Returns the original input ref.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDate(): Ref<Date>`}),` — Returns the working Date ref synchronized with the base class.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDatetime(): Datetime`}),` — Returns the mutable base utility for calendar operations.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`calendar-fields`,children:`Calendar fields`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getYear(): ComputedRef<number>`}),` — Returns the full local year.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getMonth(): ComputedRef<number>`}),` — Returns the local month, numbered 1–12.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDay(): ComputedRef<number>`}),` — Returns the local day of the month.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHour(): ComputedRef<number>`}),` — Returns the local hour, 0–23.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getMinute(): ComputedRef<number>`}),` — Returns local minutes, 0–59.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getSecond(): ComputedRef<number>`}),` — Returns local seconds, 0–59.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getMaxDay(): ComputedRef<number>`}),` — Returns the number of days in the current month, including leap years.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHoursType(): ComputedRef<GeoHours>`}),` — Returns the locale clock format, `,c.jsx(n.code,{children:`12`}),` or `,c.jsx(n.code,{children:`24`}),` as a string.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFirstDayCode(): ComputedRef<GeoFirstDay>`}),` — Returns the locale first weekday code: Sunday is 0.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`formatting`,children:`Formatting`}),`
`,c.jsx(n.h4,{id:`locale`,children:c.jsx(n.code,{children:`locale`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`locale( type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions ): ComputedRef<string>`})}),`
`,c.jsx(n.p,{children:`Returns localized output using the current format type unless an explicit type is supplied.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: GeoDate`}),` — Date output format; the constructor defaults to date.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions`}),` — Intl style or formatting options.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ datetime?.locale('date', 'long')
`})}),`
`,c.jsx(n.h4,{id:`standard`,children:c.jsx(n.code,{children:`standard`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`standard(timeZone = true): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Returns the base utility’s standard representation for the current type. `,c.jsx(n.code,{children:`timeZone`}),` controls timezone output where that format includes time.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeZone = true`}),` — Whether to include timezone information; defaults to true.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const standard = /*#__PURE__*/ datetime?.standard(false)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};