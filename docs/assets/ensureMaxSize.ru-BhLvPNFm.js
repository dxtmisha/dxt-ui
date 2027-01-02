import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/ensureMaxSize - Изменение размера изображения до максимального`}),`
`,c.jsx(t.h1,{id:`ensuremaxsize`,children:c.jsx(t.code,{children:`ensureMaxSize`})}),`
`,c.jsxs(t.p,{children:[`Гарантирует, что изображение не превышает максимальный размер, изменяя его при необходимости. Если изменение размера не требуется или завершилось сбоем, возвращает исходное изображение в формате Base64. В средах без DOM (SSR) или при ошибке загрузки разрешается пустой строкой `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsx(t.p,{children:`Эта функция полезна для оптимизации изображений перед их отправкой на сервер, что позволяет сократить использование трафика и объем занимаемой памяти.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file: Uint8Array`}),` — Файл изображения в виде `,c.jsx(t.code,{children:`Uint8Array`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress: number = 0.56`}),` — Максимальный размер в виде доли от оригинального размера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string = 'image/jpeg'`}),` — MIME-тип выходного изображения.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<string>`}),` — Возвращает промис, который разрешается в строку Base64 измененного изображения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ensureMaxSize } from '@dxtmisha/functional-basic'

async function processImage(u8array: Uint8Array) {
  const base64 = await ensureMaxSize(u8array, 0.8, 'image/webp')
  console.log(base64) // 'data:image/webp;base64,...'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};