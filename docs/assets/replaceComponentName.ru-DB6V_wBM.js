import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/replaceComponentName - Замена имени компонента в тексте`}),`
`,c.jsx(n.h1,{id:`replacecomponentname`,children:c.jsx(n.code,{children:`replaceComponentName`})}),`
`,c.jsxs(n.p,{children:[`Заменяет HTML-теги определенного компонента в текстовой строке на новые. Выполняет поиск открывающих (`,c.jsx(n.code,{children:`<name`}),`) и закрывающих (`,c.jsx(n.code,{children:`</name`}),`) тегов без учета регистра и заменяет их на `,c.jsx(n.code,{children:`componentName`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string | null`}),` — Исходный текст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string | null`}),` — Имя компонента, которое нужно заменить.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentName?: string | null`}),` — Новое имя компонента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string | undefined`}),` — Измененный текст с новыми тегами или `,c.jsx(n.code,{children:`undefined`}),`, если исходный текст не был передан.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceComponentName } from '@dxtmisha/functional-basic'

const template = '<Button>Нажми меня</Button>'
console.log(replaceComponentName(template, 'Button', 'AppButton')) 
// '<AppButton>Нажми меня</AppButton>'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};