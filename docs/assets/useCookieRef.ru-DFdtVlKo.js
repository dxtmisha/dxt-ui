import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useCookieRef - Работа с Cookie`}),`
`,c.jsx(t.h1,{id:`usecookieref`,children:c.jsx(t.code,{children:`useCookieRef`})}),`
`,c.jsxs(t.p,{children:[`Composable для работы с браузерными Cookie. Позволяет создавать реактивные переменные, которые автоматически синхронизируются с Cookie. Также поддерживает синхронизацию между вкладками через `,c.jsx(t.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(t.p,{children:[`В браузере изменения, включая вложенные объекты и массивы, сохраняются вместе в следующем цикле обновления Vue. При SSR запись выполняется синхронно, в том числе из `,c.jsx(t.code,{children:`setup()`}),`. Серверная интеграция передаёт обработчик записи cookie в HTTP-ответ через `,c.jsx(t.code,{children:`CookieStorage.init`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Название cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | string | (() => (T | string))`}),` — Значение по умолчанию. Может быть статичным значением или функцией.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CookieOptions`}),` — Дополнительные параметры для управления cookie (срок жизни, путь, домен и т.д.).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Возвращает (`,c.jsx(t.code,{children:`Ref<T | string | undefined>`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Реактивную ссылку на значение в cookie.`}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useCookieRef } from '@dxtmisha/functional'

// Создание ссылки на cookie 'theme' со значением 'light' по умолчанию
const theme = useCookieRef('theme', 'light', { age: 365 * 24 * 60 * 60 })

// Обновление значения (автоматически сохраняется в cookie)
theme.value = 'dark'

// Значение будет одинаковым во всех вкладках браузера в реальном времени
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};