import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isRegExp - Проверка на регулярное выражение`}),`
`,c.jsx(t.h1,{id:`isregexp`,children:c.jsx(t.code,{children:`isRegExp`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли переданное значение объектом регулярного выражения (`,c.jsx(t.code,{children:`RegExp`}),`), включая межконтекстные экземпляры (из `,c.jsx(t.code,{children:`iframe`}),`, Web Workers или отдельных контекстов `,c.jsx(t.code,{children:`node:vm`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Функция объединяет стандартную проверку `,c.jsx(t.code,{children:`value instanceof RegExp`}),` и проверку тега прототипа `,c.jsx(t.code,{children:`Object.prototype.toString.call(value) === '[object RegExp]'`}),`. Это гарантирует корректную работу в архитектурах с изолированными контекстами (таких как UI плагинов Figma или модульные микрофронтенды), где `,c.jsx(t.code,{children:`instanceof`}),` возвращает `,c.jsx(t.code,{children:`false`}),` из-за различия прототипов глобальных объектов.`]}),`
`,c.jsxs(t.p,{children:[`Объект с явно заданным `,c.jsx(t.code,{children:`Symbol.toStringTag: "RegExp"`}),` также проходит проверку строкового тега.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`value is RegExp`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Возвращает `,c.jsx(t.code,{children:`true`}),`, если переданное значение является объектом регулярного выражения, иначе `,c.jsx(t.code,{children:`false`}),`. Выступает в роли защитника типа (type guard) TypeScript, автоматически сужая тип переменной до `,c.jsx(t.code,{children:`RegExp`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isRegExp } from '@dxtmisha/functional-basic'

// Регулярные выражения
console.log(isRegExp(/^[a-z]+$/i)) // true
console.log(isRegExp(new RegExp('test'))) // true

// Межконтекстные регулярные выражения (например, из iframe)
const frame = document.createElement('iframe')
document.body.append(frame)
const iframeWindow = frame.contentWindow as Window & typeof globalThis
console.log(isRegExp(new iframeWindow.RegExp('foo'))) // true
frame.remove()

// Не являющиеся регулярными выражениями типы
console.log(isRegExp('/^[a-z]+$/')) // false (это строка, а не RegExp)
console.log(isRegExp({ source: 'test', flags: 'i' })) // false
console.log(isRegExp(null)) // false
console.log(isRegExp(undefined)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};