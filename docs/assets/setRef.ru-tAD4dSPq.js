import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/setRef - Обновление значения`}),`
`,c.jsx(n.h1,{id:`setref`,children:c.jsx(n.code,{children:`setRef`})}),`
`,c.jsxs(n.p,{children:[`Утилитарная функция, которая обновляет значение реактивной переменной `,c.jsx(n.code,{children:`Ref`}),`. Она включает встроенную проверку, гарантирующую, что обновление происходит только в том случае, если новое значение отличается от текущего, что предотвращает лишние срабатывания реактивности.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<T>`}),` — Реактивный элемент (`,c.jsx(n.code,{children:`Ref`}),`) для обновления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Новое значение для присвоения `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { setRef } from '@dxtmisha/functional'

const status = ref('idle')

// Обновляет значение на 'loading'
setRef(status, 'loading')

// Этот вызов будет проигнорирован, так как значение уже 'loading'
setRef(status, 'loading')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};