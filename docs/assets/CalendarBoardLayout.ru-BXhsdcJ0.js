import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/CalendarBoardLayout - Движок раскладки календарной доски`}),`
`,c.jsx(r.h1,{id:`класс-calendarboardlayout`,children:`Класс CalendarBoardLayout`}),`
`,c.jsxs(r.p,{children:[`Класс `,c.jsx(r.code,{children:`CalendarBoardLayout`}),` — `,c.jsx(r.strong,{children:`чистый статический движок раскладки`}),`, общий для досок месяца, таймлайна и года. Он нормализует события, раскладывает многодневные полосы по дорожкам и разводит пересекающиеся по времени события по колонкам.`]}),`
`,c.jsx(r.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`normalizeEvents(events?: readonly CalendarBoardEventInput[]): CalendarBoardEventNormalized[]`}),` — нормализует и сортирует входные события.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`buildDayEventMap(events, rangeStart, rangeEnd): Map<CalendarDateString, CalendarBoardEventNormalized[]>`}),` — словарь активных событий по каждому дню диапазона.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`buildRangeLanes(events, rangeStart, rangeEnd): CalendarBoardLaneSegment[]`}),` — раскладывает события ряда дней по непересекающимся дорожкам.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`buildTimedColumns(events, date): CalendarBoardTimedSegment[]`}),` — колонки бок о бок для событий с временем за один день.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { CalendarBoardLayout } from '@dxtmisha/constructor'

const events = CalendarBoardLayout.normalizeEvents([
  { id: 1, title: 'Conference', start: '2026-03-02', end: '2026-03-04' },
  { id: 2, title: 'Call', start: '2026-03-03T10:00', end: '2026-03-03T11:00' }
])

const lanes = CalendarBoardLayout.buildRangeLanes(events, '2026-03-02', '2026-03-08')
const columns = CalendarBoardLayout.buildTimedColumns(events, '2026-03-03')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};