import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/fetchFramesSelected - Получение выбранных фреймов`}),`
`,l.jsx(r.h1,{id:`fetchframesselected`,children:l.jsx(r.code,{children:`fetchFramesSelected`})}),`
`,l.jsx(r.p,{children:`Утилита для получения идентификаторов (ID) выбранных в данный момент фреймов в Figma. Обеспечивает связь между интерфейсом (UI) и основной частью плагина для доступа к текущему выбору пользователя.`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Параметры:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`callback: (selected: string[]) => void`}),` — Функция, которая будет вызвана после получения списка ID выбранных фреймов.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Возвращает:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchFramesSelected } from '@dxtmisha/figma'

// Получить выбранные фреймы и вывести их ID в консоль
fetchFramesSelected((selectedIds) => {
if (selectedIds.length === 0) {
  console.log('Фреймы не выбраны')
} else {
  console.log('ID выбранных фреймов:', selectedIds)
}
})
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};