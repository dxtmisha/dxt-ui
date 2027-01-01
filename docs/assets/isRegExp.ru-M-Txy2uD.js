import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isRegExp - Проверка на регулярное выражение`}),`
`,c.jsx(n.h1,{id:`isregexp`,children:c.jsx(n.code,{children:`isRegExp`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли переданное значение объектом регулярного выражения (`,c.jsx(n.code,{children:`RegExp`}),`), включая межконтекстные экземпляры (из `,c.jsx(n.code,{children:`iframe`}),`, Web Workers или отдельных контекстов `,c.jsx(n.code,{children:`node:vm`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Функция объединяет стандартную проверку `,c.jsx(n.code,{children:`value instanceof RegExp`}),` и проверку тега прототипа `,c.jsx(n.code,{children:`Object.prototype.toString.call(value) === '[object RegExp]'`}),`. Это гарантирует корректную работу в архитектурах с изолированными контекстами (таких как UI плагинов Figma или модульные микрофронтенды), где `,c.jsx(n.code,{children:`instanceof`}),` возвращает `,c.jsx(n.code,{children:`false`}),` из-за различия прототипов глобальных объектов.`]}),`
`,c.jsxs(n.p,{children:[`Объект с явно заданным `,c.jsx(n.code,{children:`Symbol.toStringTag: "RegExp"`}),` также проходит проверку строкового тега.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`value is RegExp`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Возвращает `,c.jsx(n.code,{children:`true`}),`, если переданное значение является объектом регулярного выражения, иначе `,c.jsx(n.code,{children:`false`}),`. Выступает в роли защитника типа (type guard) TypeScript, автоматически сужая тип переменной до `,c.jsx(n.code,{children:`RegExp`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isRegExp } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};