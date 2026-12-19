import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Медиа и бинарные данные/getImageSrc - Получение адреса источника изображения`}),`
`,c.jsx(n.h1,{id:`getimagesrc`,children:c.jsx(n.code,{children:`getImageSrc`})}),`
`,c.jsxs(n.p,{children:[`Служит для безопасного извлечения строки источника (`,c.jsx(n.code,{children:`src`}),`) из объекта изображения `,c.jsx(n.code,{children:`HTMLImageElement`}),`, объекта со свойством `,c.jsx(n.code,{children:`src`}),` или строкового значения (URL / Data URL). Если на вход подана строка, она возвращается без изменений. Если передан элемент `,c.jsx(n.code,{children:`<img>`}),` или объект со свойством `,c.jsx(n.code,{children:`src`}),`, возвращается строковое значение его `,c.jsx(n.code,{children:`src`}),`. Для неподдерживаемого значения или нестрокового `,c.jsx(n.code,{children:`src`}),` возвращается пустая строка.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: unknown`}),` — Элемент изображения, объект со строковым `,c.jsx(n.code,{children:`src`}),` или строковый источник (URL). Для неподдерживаемых значений, включая `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`, возвращается пустая строка.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Строка источника изображения или пустая строка `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getImageSrc } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};