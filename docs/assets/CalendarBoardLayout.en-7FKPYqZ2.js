import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/CalendarBoardLayout - Calendar board layout engine`}),`
`,c.jsx(r.h1,{id:`calendarboardlayout-class`,children:`CalendarBoardLayout Class`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`CalendarBoardLayout`}),` class is a `,c.jsx(r.strong,{children:`pure static layout engine`}),` shared by the month, timeline and year calendar boards. It normalizes events, packs multi-day bars into lanes and resolves overlapping timed events into columns.`]}),`
`,c.jsx(r.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`normalizeEvents(events?: readonly CalendarBoardEventInput[]): CalendarBoardEventNormalized[]`}),` — normalizes and sorts the input events.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`buildDayEventMap(events, rangeStart, rangeEnd): Map<CalendarDateString, CalendarBoardEventNormalized[]>`}),` — lookup of the active events for every day of the range.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`buildRangeLanes(events, rangeStart, rangeEnd): CalendarBoardLaneSegment[]`}),` — packs events of a row of days into non-overlapping lanes.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`buildTimedColumns(events, date): CalendarBoardTimedSegment[]`}),` — side-by-side columns for timed events of one day.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { CalendarBoardLayout } from '@dxtmisha/constructor'

const events = CalendarBoardLayout.normalizeEvents([
  { id: 1, title: 'Conference', start: '2026-03-02', end: '2026-03-04' },
  { id: 2, title: 'Call', start: '2026-03-03T10:00', end: '2026-03-03T11:00' }
])

const lanes = CalendarBoardLayout.buildRangeLanes(events, '2026-03-02', '2026-03-08')
const columns = CalendarBoardLayout.buildTimedColumns(events, '2026-03-03')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};