import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma-code/Functions/makeFigmaTexts - Отслеживание текстовых элементов`}),`
`,l.jsx(n.h1,{id:`makefigmatexts`,children:l.jsx(n.code,{children:`makeFigmaTexts`})}),`
`,l.jsxs(n.p,{children:[`Утилита для автоматизации процесса отслеживания изменений выделения в Figma. Она настраивает глобальный слушатель события `,l.jsx(n.code,{children:`selectionchange`}),`, который при каждом срабатывании собирает данные о текстовых элементах и скриншоты текущей страницы, отправляя их в интерфейс (UI) плагина.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Параметры:`}),`
Отсутствуют.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { makeFigmaTexts } from '@dxtmisha/figma-code'

// Инициализация в основной части плагина (обычно в code.ts)
makeFigmaTexts()

// Теперь при каждом изменении выделения пользователем, 
// UI будет получать обновленные данные о текстах и скриншоты.
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};