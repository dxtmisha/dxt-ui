import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isAutofillElement - Проверка автозаполнения элемента`}),`
`,c.jsx(t.h1,{id:`isautofillelement`,children:c.jsx(t.code,{children:`isAutofillElement`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, соответствует ли элемент псевдоклассам автозаполнения браузера (`,c.jsx(t.code,{children:`:autofill`}),`, `,c.jsx(t.code,{children:`:-webkit-autofill`}),`, `,c.jsx(t.code,{children:`:-moz-ui-autofill`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Каждый псевдокласс проверяется по отдельности внутри `,c.jsx(t.code,{children:`try/catch`}),`, так как вызов `,c.jsx(t.code,{children:`element.matches()`}),` со строкой через запятую выбрасывает `,c.jsx(t.code,{children:`SyntaxError`}),`, если хотя бы один вендорный селектор не поддерживается текущим браузером.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — CSS-селектор, `,c.jsx(t.code,{children:`Element`}),` или `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если элемент соответствует состоянию автозаполнения, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isAutofillElement } from '@dxtmisha/functional-basic'

const input = document.querySelector<HTMLInputElement>('input[autocomplete="tel"]')

if (isAutofillElement(input)) {
  console.log('Применено автозаполнение браузера')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};