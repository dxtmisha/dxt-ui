import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useBroadcastValueRef - Синхронизация данных между вкладками`}),`
`,c.jsx(n.h1,{id:`usebroadcastvalueref`,children:c.jsx(n.code,{children:`useBroadcastValueRef`})}),`
`,c.jsxs(n.p,{children:[`Composable для создания реактивной переменной, значение которой синхронизируется между всеми открытыми вкладками браузера в рамках одного домена. Использует `,c.jsx(n.code,{children:`BroadcastChannel`}),` через класс `,c.jsx(n.code,{children:`BroadcastMessage`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — уникальное имя значения. Будет использовано для создания канала связи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | string | (() => (T | string))`}),` — значение по умолчанию. Может быть статичным или функцией.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Ref<T | string | undefined>`}),` — реактивная ссылка на значение. При изменении значения в одной вкладке, оно автоматически обновится во всех остальных.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Использует паттерн `,c.jsx(n.strong,{children:`Singleton`}),`: при вызове с тем же именем `,c.jsx(n.code,{children:`name`}),` в рамках одного приложения, вернется та же самая ссылка `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Автоматически оборачивает имя в префикс `,c.jsx(n.code,{children:`broadcast--`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useBroadcastValueRef } from '@dxtmisha/functional'

// Вкладка 1
const userStatus = useBroadcastValueRef('user-status', 'offline')
userStatus.value = 'online'

// Вкладка 2 (тот же домен)
const userStatus = useBroadcastValueRef('user-status', 'offline')
// userStatus.value автоматически станет 'online'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};