import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma-code/Functions/getFigmaItemById - Получение элемента Figma по ID`}),`
`,l.jsx(n.h1,{id:`getfigmaitembyid`,children:l.jsx(n.code,{children:`getFigmaItemById`})}),`
`,l.jsxs(n.p,{children:[`Асинхронная утилита для получения узла Figma по его идентификатору и оборачивания его в экземпляр класса `,l.jsx(n.code,{children:`FigmaItem`}),`. Это упрощает дальнейшую работу с узлом, такую как проверка типов, управление выделением или экспорт.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — Идентификатор (ID) узла Figma.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`Promise<FigmaItem | undefined>`}),` — Экземпляр `,l.jsx(n.code,{children:`FigmaItem`}),`, оборачивающий узел, или `,l.jsx(n.code,{children:`undefined`}),`, если узел не найден.`]}),`
`,l.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,l.jsx(n.h3,{id:`figmaitem`,children:`FigmaItem`}),`
`,l.jsx(n.p,{children:`Класс-обертка для узлов Figma, предоставляющий высокоуровневые методы для:`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[`Проверки типов узлов (`,l.jsx(n.code,{children:`isFrame()`}),`, `,l.jsx(n.code,{children:`isText()`}),` и т.д.).`]}),`
`,l.jsx(n.li,{children:`Доступа к родительским и дочерним элементам.`}),`
`,l.jsx(n.li,{children:`Экспорта в различные форматы.`}),`
`,l.jsx(n.li,{children:`Управления выделением и фокусом вьюпорта.`}),`
`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { getFigmaItemById } from '@dxtmisha/figma-code'

async function highlightFrame(frameId: string) {
const item = await getFigmaItemById(frameId)

if (item && item.isFrame()) {
  item.toSelection()
  console.log('Выбран фрейм:', item.getName())
} else {
  console.log('Фрейм не найден или не является узлом типа FRAME')
}
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};