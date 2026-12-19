import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/getArrayHighlightMatch - Структурированное выделение совпадений`}),`
`,l.jsx(n.h1,{id:`getarrayhighlightmatch`,children:l.jsx(n.code,{children:`getArrayHighlightMatch`})}),`
`,l.jsxs(n.p,{children:[`Утилита для разделения строки на массив объектов для выделения совпадений. Каждый объект содержит `,l.jsx(n.code,{children:`text`}),` и логическое значение `,l.jsx(n.code,{children:`isMatch`}),`, указывающее, соответствует ли фрагмент поисковому запросу. Это полезно для UI-фреймворков (Vue, React), чтобы отрисовывать подсвеченный текст без использования `,l.jsx(n.code,{children:`v-html`}),`.`]}),`
`,l.jsxs(n.p,{children:[`Совпадения нулевой длины игнорируются. При Unicode-флагах `,l.jsx(n.code,{children:`u`}),` или `,l.jsx(n.code,{children:`v`}),` поиск проходит целую кодовую точку, включая emoji, без изменения состояния входного RegExp.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: unknown`}),` — Исходное значение или строка для обработки.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`search?: string | RegExp`}),` — Строка поиска (поддерживает поиск по нескольким словам через пробел) или регулярное выражение.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`HighlightMatchItem[]`}),` (`,l.jsx(n.code,{children:`{ text: string, isMatch: boolean }[]`}),`) — Массив текстовых сегментов со статусом совпадения.`]}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};