import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/ensureMaxSize - Изменение размера изображения до максимального`}),`
`,c.jsx(n.h1,{id:`ensuremaxsize`,children:c.jsx(n.code,{children:`ensureMaxSize`})}),`
`,c.jsxs(n.p,{children:[`Гарантирует, что изображение не превышает максимальный размер, изменяя его при необходимости. Если изменение размера не требуется или завершилось сбоем, возвращает исходное изображение в формате Base64. В средах без DOM (SSR) или при ошибке загрузки разрешается пустой строкой `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsx(n.p,{children:`Эта функция полезна для оптимизации изображений перед их отправкой на сервер, что позволяет сократить использование трафика и объем занимаемой памяти.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file: Uint8Array`}),` — Файл изображения в виде `,c.jsx(n.code,{children:`Uint8Array`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress: number = 0.56`}),` — Максимальный размер в виде доли от оригинального размера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string = 'image/jpeg'`}),` — MIME-тип выходного изображения.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Promise<string>`}),` — Возвращает промис, который разрешается в строку Base64 измененного изображения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ensureMaxSize } from '@dxtmisha/functional-basic'

async function processImage(u8array: Uint8Array) {
  const base64 = await ensureMaxSize(u8array, 0.8, 'image/webp')
  console.log(base64) // 'data:image/webp;base64,...'
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};