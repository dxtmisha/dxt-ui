import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/getArrayHighlightMatch - Структурированное выделение совпадений`}),`
`,l.jsx(t.h1,{id:`getarrayhighlightmatch`,children:l.jsx(t.code,{children:`getArrayHighlightMatch`})}),`
`,l.jsxs(t.p,{children:[`Утилита для разделения строки на массив объектов для выделения совпадений. Каждый объект содержит `,l.jsx(t.code,{children:`text`}),` и логическое значение `,l.jsx(t.code,{children:`isMatch`}),`, указывающее, соответствует ли фрагмент поисковому запросу. Это полезно для UI-фреймворков (Vue, React), чтобы отрисовывать подсвеченный текст без использования `,l.jsx(t.code,{children:`v-html`}),`.`]}),`
`,l.jsxs(t.p,{children:[`Совпадения нулевой длины игнорируются. При Unicode-флагах `,l.jsx(t.code,{children:`u`}),` или `,l.jsx(t.code,{children:`v`}),` поиск проходит целую кодовую точку, включая emoji, без изменения состояния входного RegExp.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: unknown`}),` — Исходное значение или строка для обработки.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`search?: string | RegExp`}),` — Строка поиска (поддерживает поиск по нескольким словам через пробел) или регулярное выражение.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`HighlightMatchItem[]`}),` (`,l.jsx(t.code,{children:`{ text: string, isMatch: boolean }[]`}),`) — Массив текстовых сегментов со статусом совпадения.`]}),`
`,l.jsx(c,{language:`typescript`,code:`
import { getArrayHighlightMatch } from '@dxtmisha/functional-basic'

const result = getArrayHighlightMatch('Привет мир', 'привет')
/*
[
{ text: 'Привет', isMatch: true },
{ text: ' мир', isMatch: false }
]
*/

// Выводите segment.text как обычный текст.
// Используйте segment.isMatch для выбора класса подсветки.
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};