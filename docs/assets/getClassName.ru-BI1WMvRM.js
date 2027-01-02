import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getClassName - Получение имени класса из свойств`}),`
`,c.jsx(t.h1,{id:`getclassname`,children:c.jsx(t.code,{children:`getClassName`})}),`
`,c.jsxs(t.p,{children:[`Утилитарная функция, которая извлекает и нормализует свойство `,c.jsx(t.code,{children:`class`}),` из заданного объекта свойств с помощью `,c.jsx(t.code,{children:`normalizeClass`}),` из Vue. Поддерживает строки, объекты и массивы, возвращая нормализованную строку классов или `,c.jsx(t.code,{children:`undefined`}),`, если класс пуст или отсутствует.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: T | unknown`}),` — Объект свойств компонента, который может содержать свойство `,c.jsx(t.code,{children:`class`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string | undefined`}),` — Нормализованное имя класса в виде строки, если оно присутствует и не пустое, в противном случае `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getClassName } from '@dxtmisha/functional'

// Возвращает 'my-custom-class'
const className1 = getClassName({ class: 'my-custom-class', otherProp: 1 })

// Возвращает 'active' (синтаксис объектов)
const className2 = getClassName({ class: { active: true, disabled: false } })

// Возвращает 'c1 c2' (синтаксис массивов)
const className3 = getClassName({ class: ['c1', 'c2'] })

// Возвращает undefined, так как 'class' отсутствует или пуст
const className4 = getClassName({ otherProp: 1 })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};