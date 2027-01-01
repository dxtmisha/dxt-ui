import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/replaceComponentName - Замена имени компонента в тексте`}),`
`,c.jsx(t.h1,{id:`replacecomponentname`,children:c.jsx(t.code,{children:`replaceComponentName`})}),`
`,c.jsxs(t.p,{children:[`Заменяет HTML-теги определенного компонента в текстовой строке на новые. Выполняет поиск открывающих (`,c.jsx(t.code,{children:`<name`}),`) и закрывающих (`,c.jsx(t.code,{children:`</name`}),`) тегов без учета регистра и заменяет их на `,c.jsx(t.code,{children:`componentName`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string | null`}),` — Исходный текст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string | null`}),` — Имя компонента, которое нужно заменить.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentName?: string | null`}),` — Новое имя компонента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string | undefined`}),` — Измененный текст с новыми тегами или `,c.jsx(t.code,{children:`undefined`}),`, если исходный текст не был передан.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceComponentName } from '@dxtmisha/functional-basic'

const template = '<Button>Нажми меня</Button>'
console.log(replaceComponentName(template, 'Button', 'AppButton')) 
// '<AppButton>Нажми меня</AppButton>'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};