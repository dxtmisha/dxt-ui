import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma-code/Functions/getFigmaItemById - Получение элемента Figma по ID`}),`
`,l.jsx(t.h1,{id:`getfigmaitembyid`,children:l.jsx(t.code,{children:`getFigmaItemById`})}),`
`,l.jsxs(t.p,{children:[`Асинхронная утилита для получения узла Figma по его идентификатору и оборачивания его в экземпляр класса `,l.jsx(t.code,{children:`FigmaItem`}),`. Это упрощает дальнейшую работу с узлом, такую как проверка типов, управление выделением или экспорт.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — Идентификатор (ID) узла Figma.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`Promise<FigmaItem | undefined>`}),` — Экземпляр `,l.jsx(t.code,{children:`FigmaItem`}),`, оборачивающий узел, или `,l.jsx(t.code,{children:`undefined`}),`, если узел не найден.`]}),`
`,l.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,l.jsx(t.h3,{id:`figmaitem`,children:`FigmaItem`}),`
`,l.jsx(t.p,{children:`Класс-обертка для узлов Figma, предоставляющий высокоуровневые методы для:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[`Проверки типов узлов (`,l.jsx(t.code,{children:`isFrame()`}),`, `,l.jsx(t.code,{children:`isText()`}),` и т.д.).`]}),`
`,l.jsx(t.li,{children:`Доступа к родительским и дочерним элементам.`}),`
`,l.jsx(t.li,{children:`Экспорта в различные форматы.`}),`
`,l.jsx(t.li,{children:`Управления выделением и фокусом вьюпорта.`}),`
`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};