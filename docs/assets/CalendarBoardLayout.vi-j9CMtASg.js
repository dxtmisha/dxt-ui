import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/CalendarBoardLayout - Bộ tính bố cục bảng lịch`}),`
`,c.jsx(t.h1,{id:`lớp-calendarboardlayout`,children:`Lớp CalendarBoardLayout`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CalendarBoardLayout`}),` là `,c.jsx(t.strong,{children:`bộ tính bố cục tĩnh thuần túy`}),` dùng chung cho bảng lịch tháng, timeline và năm. Lớp chuẩn hóa sự kiện, xếp thanh nhiều ngày vào các làn và chia cột cho các sự kiện trùng giờ.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeEvents(events?: readonly CalendarBoardEventInput[]): CalendarBoardEventNormalized[]`}),` — chuẩn hóa và sắp xếp sự kiện đầu vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildDayEventMap(events, rangeStart, rangeEnd): Map<CalendarDateString, CalendarBoardEventNormalized[]>`}),` — bảng tra sự kiện diễn ra theo từng ngày trong khoảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildRangeLanes(events, rangeStart, rangeEnd): CalendarBoardLaneSegment[]`}),` — xếp sự kiện của một hàng ngày vào các làn không chồng nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildTimedColumns(events, date): CalendarBoardTimedSegment[]`}),` — các cột song song cho sự kiện có giờ trong một ngày.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CalendarBoardLayout } from '@dxtmisha/constructor'

const events = CalendarBoardLayout.normalizeEvents([
  { id: 1, title: 'Conference', start: '2026-03-02', end: '2026-03-04' },
  { id: 2, title: 'Call', start: '2026-03-03T10:00', end: '2026-03-03T11:00' }
])

const lanes = CalendarBoardLayout.buildRangeLanes(events, '2026-03-02', '2026-03-08')
const columns = CalendarBoardLayout.buildTimedColumns(events, '2026-03-03')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};