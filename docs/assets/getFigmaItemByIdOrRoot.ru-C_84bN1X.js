import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma-code/Functions/getFigmaItemByIdOrRoot - Получение узла Figma или корня документа`}),`
`,l.jsx(r.h1,{id:`getfigmaitembyidorroot`,children:l.jsx(r.code,{children:`getFigmaItemByIdOrRoot`})}),`
`,l.jsxs(r.p,{children:[`Асинхронная утилита, которая получает узел Figma по его ID. Если ID не указан или узел не найден, функция возвращает корень документа (`,l.jsx(r.code,{children:`figma.root`}),`). Это удобно для операций, которые могут быть направлены как на конкретный элемент, так и на весь документ в целом.`]}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Параметры:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`id?: string`}),` — (Опционально) Идентификатор (ID) узла Figma.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Возвращает:`}),`
`,l.jsx(r.code,{children:`Promise<T>`}),` — Полученный узел Figma или `,l.jsx(r.code,{children:`figma.root`}),`.`]}),`
`,l.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { getFigmaItemByIdOrRoot } from '@dxtmisha/figma-code'

async function getStorageNode(id?: string) {
// Если id указан, пытается получить этот узел.
// В противном случае возвращает figma.root.
const node = await getFigmaItemByIdOrRoot(id)

console.log('Имя целевого узла:', node.name)
}
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};