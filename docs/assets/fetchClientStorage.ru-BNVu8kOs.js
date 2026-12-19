import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/figma/Functions/fetchClientStorage - Получение данных из клиентского хранилища`}),`
`,l.jsx(n.h1,{id:`fetchclientstorage`,children:l.jsx(n.code,{children:`fetchClientStorage`})}),`
`,l.jsxs(n.p,{children:[`Утилита для получения данных из клиентского хранилища Figma (`,l.jsx(n.code,{children:`clientStorage`}),`). Обеспечивает связь между интерфейсом (UI) и основной частью плагина для извлечения сохраненных значений.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — Ключ (имя) в хранилище.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (value: T) => void`}),` — Функция, которая будет вызвана после получения данных.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`defaultValue?: T`}),` — (Опционально) Значение по умолчанию, если ключ в хранилище отсутствует.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`isOnce: boolean = true`}),` — Если `,l.jsx(n.code,{children:`true`}),`, колбэк будет вызван только один раз.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};