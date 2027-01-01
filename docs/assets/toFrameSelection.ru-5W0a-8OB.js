import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma-code/Functions/toFrameSelection - Выделение и фокус на фрейме`}),`
`,l.jsx(r.h1,{id:`toframeselection`,children:l.jsx(r.code,{children:`toFrameSelection`})}),`
`,l.jsx(r.p,{children:`Асинхронная утилита, которая находит узел Figma по его ID, перемещает к нему вьюпорт и выделяет его. Если узел находится на другой странице, функция автоматически переключит текущую страницу.`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Параметры:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`id?: string`}),` — (Опционально) Идентификатор (ID) узла для выделения.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Возвращает:`}),`
`,l.jsx(r.code,{children:`Promise<void>`})]}),`
`,l.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toFrameSelection } from '@dxtmisha/figma-code'

async function jumpToElement(nodeId: string) {
await toFrameSelection(nodeId)
console.log('Вид перемещен и узел выделен')
}
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};