import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma-code/Functions/setupClientStorage - Настройка обработчиков клиентского хранилища`}),`
`,l.jsx(n.h1,{id:`setupclientstorage`,children:l.jsx(n.code,{children:`setupClientStorage`})}),`
`,l.jsxs(n.p,{children:[`Утилита для настройки обработчиков запросов к клиентскому хранилищу Figma (`,l.jsx(n.code,{children:`clientStorage`}),`). Она связывает запросы из интерфейса (UI) на чтение и запись данных с фактическими операциями в основной части плагина.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Параметры:`}),`
Отсутствуют.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { setupClientStorage } from '@dxtmisha/figma-code'

// Инициализация в основной части плагина (обычно в code.ts)
setupClientStorage()

// Теперь UI может использовать fetchClientStorage и sendClientStorage 
// для взаимодействия с хранилищем Figma.
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};