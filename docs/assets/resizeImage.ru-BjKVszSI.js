import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/resizeImage - Асинхронное масштабирование изображения`}),`
`,c.jsx(t.h1,{id:`resizeimage`,children:c.jsx(t.code,{children:`resizeImage`})}),`
`,c.jsxs(t.p,{children:[`Асинхронно загружает и масштабирует изображение, если его ширина или высота превышают указанный максимальный размер `,c.jsx(t.code,{children:`maxSize`}),`. Возвращает Promise со строкой Data URL уменьшенного изображения или исходным URL/строкой, если уменьшение не требуется.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: HTMLImageElement | string | null`}),` — Элемент изображения или строковый источник (URL, Data URL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxSize?: number = 1280`}),` — Максимальный допустимый размер в пикселях (по умолчанию `,c.jsx(t.code,{children:`1280`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeData?: string`}),` — Опциональный MIME-тип для результирующего Data URL (например, `,c.jsx(t.code,{children:`'image/jpeg'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<string>`}),` — Промис со строкой Data URL сжатого изображения или исходным источником.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resizeImage } from '@dxtmisha/functional-basic'

// Уменьшение изображения из Data URL или URL
const resizedDataUrl = await resizeImage('data:image/png;base64,...', 1280)
console.log(resizedDataUrl)

// Использование с элементом <img>
const img = document.querySelector('img')
if (img) {
  const result = await resizeImage(img, 800, 'image/jpeg')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};