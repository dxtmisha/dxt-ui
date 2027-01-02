import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/fetchFramesSelected - Получение выбранных фреймов`}),`
`,l.jsx(t.h1,{id:`fetchframesselected`,children:l.jsx(t.code,{children:`fetchFramesSelected`})}),`
`,l.jsx(t.p,{children:`Утилита для получения идентификаторов (ID) выбранных в данный момент фреймов в Figma. Обеспечивает связь между интерфейсом (UI) и основной частью плагина для доступа к текущему выбору пользователя.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (selected: string[]) => void`}),` — Функция, которая будет вызвана после получения списка ID выбранных фреймов.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};