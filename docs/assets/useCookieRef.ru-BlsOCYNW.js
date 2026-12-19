import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useCookieRef - Работа с Cookie`}),`
`,c.jsx(n.h1,{id:`usecookieref`,children:c.jsx(n.code,{children:`useCookieRef`})}),`
`,c.jsxs(n.p,{children:[`Composable для работы с браузерными Cookie. Позволяет создавать реактивные переменные, которые автоматически синхронизируются с Cookie. Также поддерживает синхронизацию между вкладками через `,c.jsx(n.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(n.p,{children:[`В браузере изменения, включая вложенные объекты и массивы, сохраняются вместе в следующем цикле обновления Vue. При SSR запись выполняется синхронно, в том числе из `,c.jsx(n.code,{children:`setup()`}),`. Серверная интеграция передаёт обработчик записи cookie в HTTP-ответ через `,c.jsx(n.code,{children:`CookieStorage.init`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Название cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | string | (() => (T | string))`}),` — Значение по умолчанию. Может быть статичным значением или функцией.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — Дополнительные параметры для управления cookie (срок жизни, путь, домен и т.д.).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Возвращает (`,c.jsx(n.code,{children:`Ref<T | string | undefined>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Реактивную ссылку на значение в cookie.`}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useCookieRef } from '@dxtmisha/functional'

// Создание ссылки на cookie 'theme' со значением 'light' по умолчанию
const theme = useCookieRef('theme', 'light', { age: 365 * 24 * 60 * 60 })

// Обновление значения (автоматически сохраняется в cookie)
theme.value = 'dark'

// Значение будет одинаковым во всех вкладках браузера в реальном времени
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};