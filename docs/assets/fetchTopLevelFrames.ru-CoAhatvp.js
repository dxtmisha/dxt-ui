import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/fetchTopLevelFrames - Получение фреймов верхнего уровня`}),`
`,l.jsx(t.h1,{id:`fetchtoplevelframes`,children:l.jsx(t.code,{children:`fetchTopLevelFrames`})}),`
`,l.jsx(t.p,{children:`Утилита для получения списка всех фреймов верхнего уровня, присутствующих в документе Figma. Обеспечивает связь между интерфейсом (UI) и основной частью плагина для доступа к структуре документа.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (frames: UiFigmaFramesList) => void`}),` — Функция, которая будет вызвана после получения списка фреймов верхнего уровня.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,l.jsx(t.h3,{id:`uifigmaframeslist`,children:`UiFigmaFramesList`}),`
`,l.jsxs(t.p,{children:[`Массив элементов `,l.jsx(t.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsx(t.h3,{id:`uifigmaframesitem`,children:`UiFigmaFramesItem`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Название фрейма.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string`}),` — Уникальный идентификатор элемента.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`image?: Uint8Array | string`}),` — (Опционально) Изображение фрейма в виде байтового массива или строки Base64.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchTopLevelFrames } from '@dxtmisha/figma'

// Получить все фреймы верхнего уровня и вывести информацию о них
fetchTopLevelFrames((frames) => {
console.log('Найдено фреймов верхнего уровня:', frames.length)

frames.forEach(frame => {
  console.log(\`Фрейм: \${frame.name} (ID: \${frame.id})\`)
})
})
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};