import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/CalendarBoardLayout - Bộ tính bố cục bảng lịch`}),`
`,c.jsx(r.h1,{id:`lớp-calendarboardlayout`,children:`Lớp CalendarBoardLayout`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`CalendarBoardLayout`}),` là `,c.jsx(r.strong,{children:`bộ tính bố cục tĩnh thuần túy`}),` dùng chung cho bảng lịch tháng, timeline và năm. Lớp chuẩn hóa sự kiện, xếp thanh nhiều ngày vào các làn và chia cột cho các sự kiện trùng giờ.`]}),`
`,c.jsx(r.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`normalizeEvents(events?: readonly CalendarBoardEventInput[]): CalendarBoardEventNormalized[]`}),` — chuẩn hóa và sắp xếp sự kiện đầu vào.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`buildDayEventMap(events, rangeStart, rangeEnd): Map<CalendarDateString, CalendarBoardEventNormalized[]>`}),` — bảng tra sự kiện diễn ra theo từng ngày trong khoảng.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`buildRangeLanes(events, rangeStart, rangeEnd): CalendarBoardLaneSegment[]`}),` — xếp sự kiện của một hàng ngày vào các làn không chồng nhau.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`buildTimedColumns(events, date): CalendarBoardTimedSegment[]`}),` — các cột song song cho sự kiện có giờ trong một ngày.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { CalendarBoardLayout } from '@dxtmisha/constructor'

const events = CalendarBoardLayout.normalizeEvents([
  { id: 1, title: 'Conference', start: '2026-03-02', end: '2026-03-04' },
  { id: 2, title: 'Call', start: '2026-03-03T10:00', end: '2026-03-03T11:00' }
])

const lanes = CalendarBoardLayout.buildRangeLanes(events, '2026-03-02', '2026-03-08')
const columns = CalendarBoardLayout.buildTimedColumns(events, '2026-03-03')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};