import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ApiError - Утилита ошибок (Статическая)`}),`
`,c.jsx(n.h1,{id:`класс-apierror`,children:`Класс ApiError`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ApiError`}),` является `,c.jsx(n.strong,{children:`основной утилитой (статической)`}),` для управления хранилищем ошибок API и идентификации сбоев. Он предоставляет централизованный синглтон-интерфейс для регистрации паттернов ошибок и преобразования сырых сетевых ответов в структурированные объекты `,c.jsx(n.code,{children:`ApiErrorItem`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический интерфейс`}),` — управление критериями ошибок и анализ ответов без необходимости создания экземпляра класса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный синглтон для SSR`}),` — использует `,c.jsx(n.code,{children:`ServerStorage`}),` для поддержания изолированного хранилища ошибок для разных запросов во время серверного рендеринга.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Регистрация правил`}),` — добавляет отдельные правила или списки в текущее хранилище ошибок.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление-хранилищем`,children:`Управление хранилищем`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStorage(): ApiErrorStorage`}),` — При наличии SSR-контекста возвращает хранилище текущего запроса, а в браузере возвращает общее хранилище страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): void`}),` — Добавляет одно или несколько правил в текущее хранилище.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`анализ`,children:`Анализ`}),`
`,c.jsx(n.h4,{id:`getitem`,children:c.jsx(n.code,{children:`getItem`})}),`
`,c.jsxs(n.p,{children:[`Анализирует сырой ответ Fetch и создает структурированный экземпляр `,c.jsx(n.code,{children:`ApiErrorItem`}),`. Это основной метод для обработки сбоев API.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethodItem`}),` — HTTP-метод запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: Response`}),` — Сырой объект ответа Fetch.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<ApiErrorItem>`}),` — Структурированный объект ошибки, содержащий проанализированные детали.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`try {
  const response = await fetch('/api/user');
  if (!response.ok) {
    const errorItem = await ApiError.getItem(ApiMethodItem.get, response);
    console.error(errorItem.getMessage());
  }
} catch (e) {
  // Обработка сетевой ошибки
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};