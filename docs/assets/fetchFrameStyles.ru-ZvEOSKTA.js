import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/fetchFrameStyles - Получение стилей фреймов`}),`
`,l.jsx(n.h1,{id:`fetchframestyles`,children:l.jsx(n.code,{children:`fetchFrameStyles`})}),`
`,l.jsx(n.p,{children:`Утилита для получения информации о стилях указанных фреймов из плагина Figma. Позволяет получить доступ к CSS-стилям, JSON-данным и текстовому содержимому для узлов и их дочерних элементов.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (value: UiFigmaFrameStylesMessengerResponse) => void`}),` — Функция, которая будет вызвана после получения данных о стилях для запрошенных фреймов.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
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
`,l.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesmessengerresponse`,children:`UiFigmaFrameStylesMessengerResponse`}),`
`,l.jsxs(n.p,{children:[`Массив элементов `,l.jsx(n.code,{children:`UiFigmaFrameStylesMessengerResponseItem`}),`.`]}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesmessengerresponseitem`,children:`UiFigmaFrameStylesMessengerResponseItem`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — Уникальный идентификатор фрейма.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`data: UiFigmaFrameStylesList`}),` — Список данных стилей для фрейма.`]}),`
`]}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesitem`,children:`UiFigmaFrameStylesItem`}),`
`,l.jsxs(n.p,{children:[`Расширяет `,l.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — Название фрейма.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — Уникальный идентификатор элемента.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`json?: UiFigmaFrameStylesData`}),` — (Опционально) Компактные данные узла в формате JSON.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`text?: string`}),` — (Опционально) Текстовое содержимое (для текстовых узлов).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`styles?: UiFigmaFrameStylesCssItem`}),` — (Опционально) Карта CSS-стилей элемента.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`childrenStyles?: UiFigmaFrameStylesCssList`}),` — (Опционально) Карта CSS-стилей дочерних элементов.`]}),`
`]})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};