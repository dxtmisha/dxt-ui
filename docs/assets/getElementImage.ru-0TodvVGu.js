import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementImage - Получение элемента изображения`}),`
`,c.jsx(t.h1,{id:`getelementimage`,children:c.jsx(t.code,{children:`getElementImage`})}),`
`,c.jsxs(t.p,{children:[`Служит для безопасного получения узла `,c.jsx(t.code,{children:`HTMLImageElement`}),`. Если на вход подана строка (ссылка на изображение), функция создаёт новый тег `,c.jsx(t.code,{children:`<img>`}),`, опционально привязывает обработчики событий `,c.jsx(t.code,{children:`onload`}),` и `,c.jsx(t.code,{children:`onerror`}),`, а затем назначает ссылку в `,c.jsx(t.code,{children:`src`}),`. Если на вход уже передан объект изображения `,c.jsx(t.code,{children:`HTMLImageElement`}),`, он возвращается сразу без изменений.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: unknown`}),` — Элемент изображения или строковый источник (URL / Base64 / Blob URL). Для остальных значений возвращается `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onload?: GetElementImageCallback`}),` (`,c.jsx(t.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Опциональный колбэк успешной загрузки изображения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onerror?: GetElementImageCallback`}),` (`,c.jsx(t.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Опциональный колбэк ошибки загрузки изображения.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`HTMLImageElement | undefined`}),` — Готовый к использованию тег `,c.jsx(t.code,{children:`<img>`}),`, либо `,c.jsx(t.code,{children:`undefined`}),`, если окружение не позволяет его создать (например, в SSR) или если аргумент `,c.jsx(t.code,{children:`image`}),` не передан.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementImage } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};