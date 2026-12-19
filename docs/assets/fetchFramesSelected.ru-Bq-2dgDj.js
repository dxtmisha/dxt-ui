import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma/Functions/fetchFramesSelected - Получение выбранных фреймов`}),`
`,l.jsx(n.h1,{id:`fetchframesselected`,children:l.jsx(n.code,{children:`fetchFramesSelected`})}),`
`,l.jsx(n.p,{children:`Утилита для получения идентификаторов (ID) выбранных в данный момент фреймов в Figma. Обеспечивает связь между интерфейсом (UI) и основной частью плагина для доступа к текущему выбору пользователя.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (selected: string[]) => void`}),` — Функция, которая будет вызвана после получения списка ID выбранных фреймов.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { fetchFramesSelected } from '@dxtmisha/figma'

// Получить выбранные фреймы и вывести их ID в консоль
fetchFramesSelected((selectedIds) => {
if (selectedIds.length === 0) {
  console.log('Фреймы не выбраны')
} else {
  console.log('ID выбранных фреймов:', selectedIds)
}
})
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};