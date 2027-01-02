import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/fetchFrameStyles - Получение стилей фреймов`}),`
`,l.jsx(t.h1,{id:`fetchframestyles`,children:l.jsx(t.code,{children:`fetchFrameStyles`})}),`
`,l.jsx(t.p,{children:`Утилита для получения информации о стилях указанных фреймов из плагина Figma. Позволяет получить доступ к CSS-стилям, JSON-данным и текстовому содержимому для узлов и их дочерних элементов.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (value: UiFigmaFrameStylesMessengerResponse) => void`}),` — Функция, которая будет вызвана после получения данных о стилях для запрошенных фреймов.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchFrameStyles } from '@dxtmisha/figma'

// Получить стили для фреймов и вывести результат в консоль
fetchFrameStyles((response) => {
response.forEach(item => {
  console.log('ID фрейма:', item.id)
  console.log('Данные стилей:', item.data)
})
})
`}),`
`,l.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesmessengerresponse`,children:`UiFigmaFrameStylesMessengerResponse`}),`
`,l.jsxs(t.p,{children:[`Массив элементов `,l.jsx(t.code,{children:`UiFigmaFrameStylesMessengerResponseItem`}),`.`]}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesmessengerresponseitem`,children:`UiFigmaFrameStylesMessengerResponseItem`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string`}),` — Уникальный идентификатор фрейма.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`data: UiFigmaFrameStylesList`}),` — Список данных стилей для фрейма.`]}),`
`]}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesitem`,children:`UiFigmaFrameStylesItem`}),`
`,l.jsxs(t.p,{children:[`Расширяет `,l.jsx(t.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Название фрейма.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string`}),` — Уникальный идентификатор элемента.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`json?: UiFigmaFrameStylesData`}),` — (Опционально) Компактные данные узла в формате JSON.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`text?: string`}),` — (Опционально) Текстовое содержимое (для текстовых узлов).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`styles?: UiFigmaFrameStylesCssItem`}),` — (Опционально) Карта CSS-стилей элемента.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`childrenStyles?: UiFigmaFrameStylesCssList`}),` — (Опционально) Карта CSS-стилей дочерних элементов.`]}),`
`]})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};