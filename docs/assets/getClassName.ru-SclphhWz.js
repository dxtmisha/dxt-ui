import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getClassName - Получение имени класса из свойств`}),`
`,c.jsx(r.h1,{id:`getclassname`,children:c.jsx(r.code,{children:`getClassName`})}),`
`,c.jsxs(r.p,{children:[`Утилитарная функция, которая извлекает и нормализует свойство `,c.jsx(r.code,{children:`class`}),` из заданного объекта свойств с помощью `,c.jsx(r.code,{children:`normalizeClass`}),` из Vue. Поддерживает строки, объекты и массивы, возвращая нормализованную строку классов или `,c.jsx(r.code,{children:`undefined`}),`, если класс пуст или отсутствует.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`props?: T | unknown`}),` — Объект свойств компонента, который может содержать свойство `,c.jsx(r.code,{children:`class`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`string | undefined`}),` — Нормализованное имя класса в виде строки, если оно присутствует и не пустое, в противном случае `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getClassName } from '@dxtmisha/functional'

// Возвращает 'my-custom-class'
const className1 = getClassName({ class: 'my-custom-class', otherProp: 1 })

// Возвращает 'active' (синтаксис объектов)
const className2 = getClassName({ class: { active: true, disabled: false } })

// Возвращает 'c1 c2' (синтаксис массивов)
const className3 = getClassName({ class: ['c1', 'c2'] })

// Возвращает undefined, так как 'class' отсутствует или пуст
const className4 = getClassName({ otherProp: 1 })
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};