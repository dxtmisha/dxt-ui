import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma-code/Functions/makeFigmaTexts - Отслеживание текстовых элементов`}),`
`,l.jsx(t.h1,{id:`makefigmatexts`,children:l.jsx(t.code,{children:`makeFigmaTexts`})}),`
`,l.jsxs(t.p,{children:[`Утилита для автоматизации процесса отслеживания изменений выделения в Figma. Она настраивает глобальный слушатель события `,l.jsx(t.code,{children:`selectionchange`}),`, который при каждом срабатывании собирает данные о текстовых элементах и скриншоты текущей страницы, отправляя их в интерфейс (UI) плагина.`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Параметры:`}),`
Отсутствуют.`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { makeFigmaTexts } from '@dxtmisha/figma-code'

// Инициализация в основной части плагина (обычно в code.ts)
makeFigmaTexts()

// Теперь при каждом изменении выделения пользователем, 
// UI будет получать обновленные данные о текстах и скриншоты.
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};