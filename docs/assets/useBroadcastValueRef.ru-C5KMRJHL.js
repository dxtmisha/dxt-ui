import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useBroadcastValueRef - Синхронизация данных между вкладками`}),`
`,c.jsx(t.h1,{id:`usebroadcastvalueref`,children:c.jsx(t.code,{children:`useBroadcastValueRef`})}),`
`,c.jsxs(t.p,{children:[`Composable для создания реактивной переменной, значение которой синхронизируется между всеми открытыми вкладками браузера в рамках одного домена. Использует `,c.jsx(t.code,{children:`BroadcastChannel`}),` через класс `,c.jsx(t.code,{children:`BroadcastMessage`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — уникальное имя значения. Будет использовано для создания канала связи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | string | (() => (T | string))`}),` — значение по умолчанию. Может быть статичным или функцией.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Ref<T | string | undefined>`}),` — реактивная ссылка на значение. При изменении значения в одной вкладке, оно автоматически обновится во всех остальных.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Использует паттерн `,c.jsx(t.strong,{children:`Singleton`}),`: при вызове с тем же именем `,c.jsx(t.code,{children:`name`}),` в рамках одного приложения, вернется та же самая ссылка `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Автоматически оборачивает имя в префикс `,c.jsx(t.code,{children:`broadcast--`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useBroadcastValueRef } from '@dxtmisha/functional'

// Вкладка 1
const userStatus = useBroadcastValueRef('user-status', 'offline')
userStatus.value = 'online'

// Вкладка 2 (тот же домен)
const userStatus = useBroadcastValueRef('user-status', 'offline')
// userStatus.value автоматически станет 'online'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};