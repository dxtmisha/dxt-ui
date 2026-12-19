import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementImage - Получение элемента изображения`}),`
`,c.jsx(n.h1,{id:`getelementimage`,children:c.jsx(n.code,{children:`getElementImage`})}),`
`,c.jsxs(n.p,{children:[`Служит для безопасного получения узла `,c.jsx(n.code,{children:`HTMLImageElement`}),`. Если на вход подана строка (ссылка на изображение), функция создаёт новый тег `,c.jsx(n.code,{children:`<img>`}),`, опционально привязывает обработчики событий `,c.jsx(n.code,{children:`onload`}),` и `,c.jsx(n.code,{children:`onerror`}),`, а затем назначает ссылку в `,c.jsx(n.code,{children:`src`}),`. Если на вход уже передан объект изображения `,c.jsx(n.code,{children:`HTMLImageElement`}),`, он возвращается сразу без изменений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: unknown`}),` — Элемент изображения или строковый источник (URL / Base64 / Blob URL). Для остальных значений возвращается `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onload?: GetElementImageCallback`}),` (`,c.jsx(n.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Опциональный колбэк успешной загрузки изображения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onerror?: GetElementImageCallback`}),` (`,c.jsx(n.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Опциональный колбэк ошибки загрузки изображения.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`HTMLImageElement | undefined`}),` — Готовый к использованию тег `,c.jsx(n.code,{children:`<img>`}),`, либо `,c.jsx(n.code,{children:`undefined`}),`, если окружение не позволяет его создать (например, в SSR) или если аргумент `,c.jsx(n.code,{children:`image`}),` не передан.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementImage } from '@dxtmisha/functional-basic'

// 1. Простое создание тега по строковому URL
const img1 = getElementImage('/path/to/image.png')
console.log(img1 instanceof HTMLImageElement) // true
console.log(img1?.src) // 'http://.../path/to/image.png'

// 2. Создание с отслеживанием загрузки и ошибок
const imgWithEvents = getElementImage(
  '/path/to/avatar.jpg',
  (image) => console.log('Картинка успешно загрузилась:', image.naturalWidth),
  (image) => console.error('Ошибка загрузки картинки:', image.src)
)

// 3. Передача существующего тега img (возвращается без изменений)
const existingImg = document.createElement('img')
const img2 = getElementImage(existingImg)
console.log(img2 === existingImg) // true
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};