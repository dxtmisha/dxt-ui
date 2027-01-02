import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/setRefChanged - Обновление значения с флагом изменения`}),`
`,c.jsx(t.h1,{id:`setrefchanged`,children:c.jsx(t.code,{children:`setRefChanged`})}),`
`,c.jsxs(t.p,{children:[`Утилитарная функция, которая обновляет значение реактивной переменной `,c.jsx(t.code,{children:`Ref`}),` только в том случае, если новое значение отличается от текущего, и возвращает `,c.jsxs(t.strong,{children:[`булев флаг (`,c.jsx(t.code,{children:`boolean`}),`)`]}),`, указывающий, произошло ли изменение. Это предотвращает лишние срабатывания реактивности и позволяет выполнять побочные действия (например, генерацию событий или синхронизацию модели) только при реальном изменении состояния.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<T>`}),` — Реактивный элемент (`,c.jsx(t.code,{children:`Ref`}),`) для обновления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — Новое значение для присвоения `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если значение `,c.jsx(t.code,{children:`Ref`}),` было обновлено, или `,c.jsx(t.code,{children:`false`}),`, если новое значение строго равно (`,c.jsx(t.code,{children:`===`}),`) текущему.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { setRefChanged } from '@dxtmisha/functional'

const activeSlide = ref(1)

// Обновляет значение на 2 и возвращает true
if (setRefChanged(activeSlide, 2)) {
  // Испускаем событие только при реальном изменении значения
}

// Возвращает false без срабатывания реактивности, так как значение уже равно 2
setRefChanged(activeSlide, 2)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};