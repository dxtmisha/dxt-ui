import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma-code/Functions/toFrameSelection - Выделение и фокус на фрейме`}),`
`,l.jsx(n.h1,{id:`toframeselection`,children:l.jsx(n.code,{children:`toFrameSelection`})}),`
`,l.jsx(n.p,{children:`Асинхронная утилита, которая находит узел Figma по его ID, перемещает к нему вьюпорт и выделяет его. Если узел находится на другой странице, функция автоматически переключит текущую страницу.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — (Опционально) Идентификатор (ID) узла для выделения.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`Promise<void>`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { toFrameSelection } from '@dxtmisha/figma-code'

async function jumpToElement(nodeId: string) {
await toFrameSelection(nodeId)
console.log('Вид перемещен и узел выделен')
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};