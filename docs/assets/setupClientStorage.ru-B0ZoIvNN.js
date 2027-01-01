import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma-code/Functions/setupClientStorage - Настройка обработчиков клиентского хранилища`}),`
`,l.jsx(t.h1,{id:`setupclientstorage`,children:l.jsx(t.code,{children:`setupClientStorage`})}),`
`,l.jsxs(t.p,{children:[`Утилита для настройки обработчиков запросов к клиентскому хранилищу Figma (`,l.jsx(t.code,{children:`clientStorage`}),`). Она связывает запросы из интерфейса (UI) на чтение и запись данных с фактическими операциями в основной части плагина.`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Параметры:`}),`
Отсутствуют.`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { setupClientStorage } from '@dxtmisha/figma-code'

// Инициализация в основной части плагина (обычно в code.ts)
setupClientStorage()

// Теперь UI может использовать fetchClientStorage и sendClientStorage 
// для взаимодействия с хранилищем Figma.
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};