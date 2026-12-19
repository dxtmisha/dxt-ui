import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isAutofillElement - Проверка автозаполнения элемента`}),`
`,c.jsx(n.h1,{id:`isautofillelement`,children:c.jsx(n.code,{children:`isAutofillElement`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, соответствует ли элемент псевдоклассам автозаполнения браузера (`,c.jsx(n.code,{children:`:autofill`}),`, `,c.jsx(n.code,{children:`:-webkit-autofill`}),`, `,c.jsx(n.code,{children:`:-moz-ui-autofill`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Каждый псевдокласс проверяется по отдельности внутри `,c.jsx(n.code,{children:`try/catch`}),`, так как вызов `,c.jsx(n.code,{children:`element.matches()`}),` со строкой через запятую выбрасывает `,c.jsx(n.code,{children:`SyntaxError`}),`, если хотя бы один вендорный селектор не поддерживается текущим браузером.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — CSS-селектор, `,c.jsx(n.code,{children:`Element`}),` или `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если элемент соответствует состоянию автозаполнения, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isAutofillElement } from '@dxtmisha/functional-basic'

const input = document.querySelector<HTMLInputElement>('input[autocomplete="tel"]')

if (isAutofillElement(input)) {
  console.log('Применено автозаполнение браузера')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};