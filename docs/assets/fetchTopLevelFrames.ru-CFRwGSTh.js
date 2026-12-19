import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma/Functions/fetchTopLevelFrames - Получение фреймов верхнего уровня`}),`
`,l.jsx(n.h1,{id:`fetchtoplevelframes`,children:l.jsx(n.code,{children:`fetchTopLevelFrames`})}),`
`,l.jsx(n.p,{children:`Утилита для получения списка всех фреймов верхнего уровня, присутствующих в документе Figma. Обеспечивает связь между интерфейсом (UI) и основной частью плагина для доступа к структуре документа.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (frames: UiFigmaFramesList) => void`}),` — Функция, которая будет вызвана после получения списка фреймов верхнего уровня.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,l.jsx(n.h3,{id:`uifigmaframeslist`,children:`UiFigmaFramesList`}),`
`,l.jsxs(n.p,{children:[`Массив элементов `,l.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsx(n.h3,{id:`uifigmaframesitem`,children:`UiFigmaFramesItem`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — Название фрейма.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — Уникальный идентификатор элемента.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`image?: Uint8Array | string`}),` — (Опционально) Изображение фрейма в виде байтового массива или строки Base64.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { fetchTopLevelFrames } from '@dxtmisha/figma'

// Получить все фреймы верхнего уровня и вывести информацию о них
fetchTopLevelFrames((frames) => {
console.log('Найдено фреймов верхнего уровня:', frames.length)

frames.forEach(frame => {
  console.log(\`Фрейм: \${frame.name} (ID: \${frame.id})\`)
})
})
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};