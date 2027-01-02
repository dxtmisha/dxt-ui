import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/replaceTemplate - Подстановка значений в строку шаблона`}),`
`,c.jsx(t.h1,{id:`replacetemplate`,children:c.jsx(t.code,{children:`replaceTemplate`})}),`
`,c.jsxs(t.p,{children:[`Упрощенный вариант шаблонизации для одного типа замены — маркеров вида `,c.jsx(t.code,{children:`[pattern]`}),`. В отличие от комплексной функции `,c.jsx(t.code,{children:`applyTemplate`}),`, которая поддерживает позиционные списки (`,c.jsx(t.code,{children:`%d`}),`..`,c.jsx(t.code,{children:`%v`}),`) и блочные теги (`,c.jsx(t.code,{children:`[tag]контент[/tag]`}),`), `,c.jsx(t.code,{children:`replaceTemplate`}),` сфокусирован на быстрой прямой подстановке значений и результатов функций по словарю ключей.`]}),`
`,c.jsx(t.p,{children:`Если значением маркера является функция, она автоматически вызывается, и в строку безопасно подставляется результат ее выполнения.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — Строка шаблона с маркерами (например, `,c.jsx(t.code,{children:`[name]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaces?: Record<string, FunctionOr<string | number | boolean | null | undefined>> | null`}),` — Объект с данными для замены, где ключ — имя маркера внутри скобок, а значение — строка, число, логическое значение или функция, возвращающая значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Новая строка с подставленными значениями.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceTemplate } from '@dxtmisha/functional-basic'

const template = 'Привет, [name]! Страница: [page]. Твой баланс: [balance].'
const data = {
  name: 'Иван',
  page: 1,
  balance: () => '$100' // Функция вычисляется при подстановке, спецсимволы $ сохраняются буквально
}

console.log(replaceTemplate(template, data)) 
// 'Привет, Иван! Страница: 1. Твой баланс: $100.'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};