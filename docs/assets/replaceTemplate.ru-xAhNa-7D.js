import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/replaceTemplate - Подстановка значений в строку шаблона`}),`
`,c.jsx(n.h1,{id:`replacetemplate`,children:c.jsx(n.code,{children:`replaceTemplate`})}),`
`,c.jsxs(n.p,{children:[`Упрощенный вариант шаблонизации для одного типа замены — маркеров вида `,c.jsx(n.code,{children:`[pattern]`}),`. В отличие от комплексной функции `,c.jsx(n.code,{children:`applyTemplate`}),`, которая поддерживает позиционные списки (`,c.jsx(n.code,{children:`%d`}),`..`,c.jsx(n.code,{children:`%v`}),`) и блочные теги (`,c.jsx(n.code,{children:`[tag]контент[/tag]`}),`), `,c.jsx(n.code,{children:`replaceTemplate`}),` сфокусирован на быстрой прямой подстановке значений и результатов функций по словарю ключей.`]}),`
`,c.jsx(n.p,{children:`Если значением маркера является функция, она автоматически вызывается, и в строку безопасно подставляется результат ее выполнения.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Строка шаблона с маркерами (например, `,c.jsx(n.code,{children:`[name]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaces?: Record<string, FunctionOr<string | number | boolean | null | undefined>> | null`}),` — Объект с данными для замены, где ключ — имя маркера внутри скобок, а значение — строка, число, логическое значение или функция, возвращающая значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Новая строка с подставленными значениями.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceTemplate } from '@dxtmisha/functional-basic'

const template = 'Привет, [name]! Страница: [page]. Твой баланс: [balance].'
const data = {
  name: 'Иван',
  page: 1,
  balance: () => '$100' // Функция вычисляется при подстановке, спецсимволы $ сохраняются буквально
}

console.log(replaceTemplate(template, data)) 
// 'Привет, Иван! Страница: 1. Твой баланс: $100.'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};