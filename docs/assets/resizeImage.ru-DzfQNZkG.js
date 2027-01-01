import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/resizeImage - Асинхронное масштабирование изображения`}),`
`,c.jsx(n.h1,{id:`resizeimage`,children:c.jsx(n.code,{children:`resizeImage`})}),`
`,c.jsxs(n.p,{children:[`Асинхронно загружает и масштабирует изображение, если его ширина или высота превышают указанный максимальный размер `,c.jsx(n.code,{children:`maxSize`}),`. Возвращает Promise со строкой Data URL уменьшенного изображения или исходным URL/строкой, если уменьшение не требуется.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: HTMLImageElement | string | null`}),` — Элемент изображения или строковый источник (URL, Data URL).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxSize?: number = 1280`}),` — Максимальный допустимый размер в пикселях (по умолчанию `,c.jsx(n.code,{children:`1280`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeData?: string`}),` — Опциональный MIME-тип для результирующего Data URL (например, `,c.jsx(n.code,{children:`'image/jpeg'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Promise<string>`}),` — Промис со строкой Data URL сжатого изображения или исходным источником.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resizeImage } from '@dxtmisha/functional-basic'

// Уменьшение изображения из Data URL или URL
const resizedDataUrl = await resizeImage('data:image/png;base64,...', 1280)
console.log(resizedDataUrl)

// Использование с элементом <img>
const img = document.querySelector('img')
if (img) {
  const result = await resizeImage(img, 800, 'image/jpeg')
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};