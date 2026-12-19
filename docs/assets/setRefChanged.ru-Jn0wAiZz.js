import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/setRefChanged - Обновление значения с флагом изменения`}),`
`,c.jsx(n.h1,{id:`setrefchanged`,children:c.jsx(n.code,{children:`setRefChanged`})}),`
`,c.jsxs(n.p,{children:[`Утилитарная функция, которая обновляет значение реактивной переменной `,c.jsx(n.code,{children:`Ref`}),` только в том случае, если новое значение отличается от текущего, и возвращает `,c.jsxs(n.strong,{children:[`булев флаг (`,c.jsx(n.code,{children:`boolean`}),`)`]}),`, указывающий, произошло ли изменение. Это предотвращает лишние срабатывания реактивности и позволяет выполнять побочные действия (например, генерацию событий или синхронизацию модели) только при реальном изменении состояния.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<T>`}),` — Реактивный элемент (`,c.jsx(n.code,{children:`Ref`}),`) для обновления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Новое значение для присвоения `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если значение `,c.jsx(n.code,{children:`Ref`}),` было обновлено, или `,c.jsx(n.code,{children:`false`}),`, если новое значение строго равно (`,c.jsx(n.code,{children:`===`}),`) текущему.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { setRefChanged } from '@dxtmisha/functional'

const activeSlide = ref(1)

// Обновляет значение на 2 и возвращает true
if (setRefChanged(activeSlide, 2)) {
  // Испускаем событие только при реальном изменении значения
}

// Возвращает false без срабатывания реактивности, так как значение уже равно 2
setRefChanged(activeSlide, 2)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};