import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma-code/Functions/getFigmaItemByIdOrRoot - Получение узла Figma или корня документа`}),`
`,l.jsx(t.h1,{id:`getfigmaitembyidorroot`,children:l.jsx(t.code,{children:`getFigmaItemByIdOrRoot`})}),`
`,l.jsxs(t.p,{children:[`Асинхронная утилита, которая получает узел Figma по его ID. Если ID не указан или узел не найден, функция возвращает корень документа (`,l.jsx(t.code,{children:`figma.root`}),`). Это удобно для операций, которые могут быть направлены как на конкретный элемент, так и на весь документ в целом.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — (Опционально) Идентификатор (ID) узла Figma.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`Promise<T>`}),` — Полученный узел Figma или `,l.jsx(t.code,{children:`figma.root`}),`.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { getFigmaItemByIdOrRoot } from '@dxtmisha/figma-code'

async function getStorageNode(id?: string) {
// Если id указан, пытается получить этот узел.
// В противном случае возвращает figma.root.
const node = await getFigmaItemByIdOrRoot(id)

console.log('Имя целевого узла:', node.name)
}
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};