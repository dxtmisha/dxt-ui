import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/figma/Functions/fetchClientStorage - Получение данных из клиентского хранилища`}),`
`,l.jsx(t.h1,{id:`fetchclientstorage`,children:l.jsx(t.code,{children:`fetchClientStorage`})}),`
`,l.jsxs(t.p,{children:[`Утилита для получения данных из клиентского хранилища Figma (`,l.jsx(t.code,{children:`clientStorage`}),`). Обеспечивает связь между интерфейсом (UI) и основной частью плагина для извлечения сохраненных значений.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Ключ (имя) в хранилище.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (value: T) => void`}),` — Функция, которая будет вызвана после получения данных.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`defaultValue?: T`}),` — (Опционально) Значение по умолчанию, если ключ в хранилище отсутствует.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isOnce: boolean = true`}),` — Если `,l.jsx(t.code,{children:`true`}),`, колбэк будет вызван только один раз.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchClientStorage } from '@dxtmisha/figma'

// 1. Базовое использование со строковым значением
fetchClientStorage<string>('user-theme', (theme) => {
console.log('Текущая тема:', theme)
}, 'light')

// 2. Получение объекта
interface UserSettings {
notifications: boolean
zoom: number
}

fetchClientStorage<UserSettings>('settings', (settings) => {
console.log('Настройки пользователя:', settings)
}, { notifications: true, zoom: 100 })

// 3. Постоянная подписка (isOnce = false)
fetchClientStorage<number>('counter', (count) => {
console.log('Счетчик обновлен:', count)
}, 0, false)
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};