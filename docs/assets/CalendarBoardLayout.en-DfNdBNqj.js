import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/CalendarBoardLayout - Calendar board layout engine`}),`
`,c.jsx(t.h1,{id:`calendarboardlayout-class`,children:`CalendarBoardLayout Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CalendarBoardLayout`}),` class is a `,c.jsx(t.strong,{children:`pure static layout engine`}),` shared by the month, timeline and year calendar boards. It normalizes events, packs multi-day bars into lanes and resolves overlapping timed events into columns.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeEvents(events?: readonly CalendarBoardEventInput[]): CalendarBoardEventNormalized[]`}),` — normalizes and sorts the input events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildDayEventMap(events, rangeStart, rangeEnd): Map<CalendarDateString, CalendarBoardEventNormalized[]>`}),` — lookup of the active events for every day of the range.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildRangeLanes(events, rangeStart, rangeEnd): CalendarBoardLaneSegment[]`}),` — packs events of a row of days into non-overlapping lanes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildTimedColumns(events, date): CalendarBoardTimedSegment[]`}),` — side-by-side columns for timed events of one day.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CalendarBoardLayout } from '@dxtmisha/constructor'

const events = CalendarBoardLayout.normalizeEvents([
  { id: 1, title: 'Conference', start: '2026-03-02', end: '2026-03-04' },
  { id: 2, title: 'Call', start: '2026-03-03T10:00', end: '2026-03-03T11:00' }
])

const lanes = CalendarBoardLayout.buildRangeLanes(events, '2026-03-02', '2026-03-08')
const columns = CalendarBoardLayout.buildTimedColumns(events, '2026-03-03')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};