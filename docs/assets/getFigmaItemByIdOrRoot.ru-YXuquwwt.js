import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma-code/Functions/getFigmaItemByIdOrRoot - Получение узла Figma или корня документа`}),`
`,l.jsx(n.h1,{id:`getfigmaitembyidorroot`,children:l.jsx(n.code,{children:`getFigmaItemByIdOrRoot`})}),`
`,l.jsxs(n.p,{children:[`Асинхронная утилита, которая получает узел Figma по его ID. Если ID не указан или узел не найден, функция возвращает корень документа (`,l.jsx(n.code,{children:`figma.root`}),`). Это удобно для операций, которые могут быть направлены как на конкретный элемент, так и на весь документ в целом.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — (Опционально) Идентификатор (ID) узла Figma.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`Promise<T>`}),` — Полученный узел Figma или `,l.jsx(n.code,{children:`figma.root`}),`.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { getFigmaItemByIdOrRoot } from '@dxtmisha/figma-code'

async function getStorageNode(id?: string) {
// Если id указан, пытается получить этот узел.
// В противном случае возвращает figma.root.
const node = await getFigmaItemByIdOrRoot(id)

console.log('Имя целевого узла:', node.name)
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};