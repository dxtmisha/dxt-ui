import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/CalendarBoardLayout - Движок раскладки календарной доски`}),`
`,c.jsx(t.h1,{id:`класс-calendarboardlayout`,children:`Класс CalendarBoardLayout`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CalendarBoardLayout`}),` — `,c.jsx(t.strong,{children:`чистый статический движок раскладки`}),`, общий для досок месяца, таймлайна и года. Он нормализует события, раскладывает многодневные полосы по дорожкам и разводит пересекающиеся по времени события по колонкам.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeEvents(events?: readonly CalendarBoardEventInput[]): CalendarBoardEventNormalized[]`}),` — нормализует и сортирует входные события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildDayEventMap(events, rangeStart, rangeEnd): Map<CalendarDateString, CalendarBoardEventNormalized[]>`}),` — словарь активных событий по каждому дню диапазона.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildRangeLanes(events, rangeStart, rangeEnd): CalendarBoardLaneSegment[]`}),` — раскладывает события ряда дней по непересекающимся дорожкам.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildTimedColumns(events, date): CalendarBoardTimedSegment[]`}),` — колонки бок о бок для событий с временем за один день.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CalendarBoardLayout } from '@dxtmisha/constructor'

const events = CalendarBoardLayout.normalizeEvents([
  { id: 1, title: 'Conference', start: '2026-03-02', end: '2026-03-04' },
  { id: 2, title: 'Call', start: '2026-03-03T10:00', end: '2026-03-03T11:00' }
])

const lanes = CalendarBoardLayout.buildRangeLanes(events, '2026-03-02', '2026-03-08')
const columns = CalendarBoardLayout.buildTimedColumns(events, '2026-03-03')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};