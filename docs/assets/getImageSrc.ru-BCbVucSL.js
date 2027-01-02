import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/getImageSrc - Получение адреса источника изображения`}),`
`,c.jsx(t.h1,{id:`getimagesrc`,children:c.jsx(t.code,{children:`getImageSrc`})}),`
`,c.jsxs(t.p,{children:[`Служит для безопасного извлечения строки источника (`,c.jsx(t.code,{children:`src`}),`) из объекта изображения `,c.jsx(t.code,{children:`HTMLImageElement`}),`, объекта со свойством `,c.jsx(t.code,{children:`src`}),` или строкового значения (URL / Data URL). Если на вход подана строка, она возвращается без изменений. Если передан элемент `,c.jsx(t.code,{children:`<img>`}),` или объект со свойством `,c.jsx(t.code,{children:`src`}),`, возвращается строковое значение его `,c.jsx(t.code,{children:`src`}),`. Для неподдерживаемого значения или нестрокового `,c.jsx(t.code,{children:`src`}),` возвращается пустая строка.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: unknown`}),` — Элемент изображения, объект со строковым `,c.jsx(t.code,{children:`src`}),` или строковый источник (URL). Для неподдерживаемых значений, включая `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`, возвращается пустая строка.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Строка источника изображения или пустая строка `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getImageSrc } from '@dxtmisha/functional-basic'

// Передаем строку - URL
const src1 = getImageSrc('https://example.com/photo.png')
console.log(src1) // 'https://example.com/photo.png'

// Передаем существующий тег img
const imgElement = document.querySelector('img')
const src2 = getImageSrc(imgElement)
console.log(src2) // 'https://example.com/...'

// Передаем объект со свойством src
const src3 = getImageSrc({ src: 'https://example.com/item.png' })
console.log(src3) // 'https://example.com/item.png'

// Передаем null или undefined
console.log(getImageSrc(undefined)) // ''
console.log(getImageSrc(null)) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};