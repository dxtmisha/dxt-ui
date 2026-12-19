import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/getClassName - Получение имени класса из свойств`}),`
`,c.jsx(n.h1,{id:`getclassname`,children:c.jsx(n.code,{children:`getClassName`})}),`
`,c.jsxs(n.p,{children:[`Утилитарная функция, которая извлекает и нормализует свойство `,c.jsx(n.code,{children:`class`}),` из заданного объекта свойств с помощью `,c.jsx(n.code,{children:`normalizeClass`}),` из Vue. Поддерживает строки, объекты и массивы, возвращая нормализованную строку классов или `,c.jsx(n.code,{children:`undefined`}),`, если класс пуст или отсутствует.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: T | unknown`}),` — Объект свойств компонента, который может содержать свойство `,c.jsx(n.code,{children:`class`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string | undefined`}),` — Нормализованное имя класса в виде строки, если оно присутствует и не пустое, в противном случае `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getClassName } from '@dxtmisha/functional'

// Возвращает 'my-custom-class'
const className1 = getClassName({ class: 'my-custom-class', otherProp: 1 })

// Возвращает 'active' (синтаксис объектов)
const className2 = getClassName({ class: { active: true, disabled: false } })

// Возвращает 'c1 c2' (синтаксис массивов)
const className3 = getClassName({ class: ['c1', 'c2'] })

// Возвращает undefined, так как 'class' отсутствует или пуст
const className4 = getClassName({ otherProp: 1 })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};