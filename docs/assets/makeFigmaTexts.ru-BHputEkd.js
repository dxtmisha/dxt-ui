import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma-code/Functions/makeFigmaTexts - Отслеживание текстовых элементов`}),`
`,l.jsx(r.h1,{id:`makefigmatexts`,children:l.jsx(r.code,{children:`makeFigmaTexts`})}),`
`,l.jsxs(r.p,{children:[`Утилита для автоматизации процесса отслеживания изменений выделения в Figma. Она настраивает глобальный слушатель события `,l.jsx(r.code,{children:`selectionchange`}),`, который при каждом срабатывании собирает данные о текстовых элементах и скриншоты текущей страницы, отправляя их в интерфейс (UI) плагина.`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Параметры:`}),`
Отсутствуют.`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Возвращает:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { makeFigmaTexts } from '@dxtmisha/figma-code'

// Инициализация в основной части плагина (обычно в code.ts)
makeFigmaTexts()

// Теперь при каждом изменении выделения пользователем, 
// UI будет получать обновленные данные о текстах и скриншоты.
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};