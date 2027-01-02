import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiError - Утилита ошибок (Статическая)`}),`
`,c.jsx(t.h1,{id:`класс-apierror`,children:`Класс ApiError`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ApiError`}),` является `,c.jsx(t.strong,{children:`основной утилитой (статической)`}),` для управления хранилищем ошибок API и идентификации сбоев. Он предоставляет централизованный синглтон-интерфейс для регистрации паттернов ошибок и преобразования сырых сетевых ответов в структурированные объекты `,c.jsx(t.code,{children:`ApiErrorItem`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический интерфейс`}),` — управление критериями ошибок и анализ ответов без необходимости создания экземпляра класса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасный синглтон для SSR`}),` — использует `,c.jsx(t.code,{children:`ServerStorage`}),` для поддержания изолированного хранилища ошибок для разных запросов во время серверного рендеринга.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Регистрация правил`}),` — добавляет отдельные правила или списки в текущее хранилище ошибок.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление-хранилищем`,children:`Управление хранилищем`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStorage(): ApiErrorStorage`}),` — При наличии SSR-контекста возвращает хранилище текущего запроса, а в браузере возвращает общее хранилище страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): void`}),` — Добавляет одно или несколько правил в текущее хранилище.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`анализ`,children:`Анализ`}),`
`,c.jsx(t.h4,{id:`getitem`,children:c.jsx(t.code,{children:`getItem`})}),`
`,c.jsxs(t.p,{children:[`Анализирует сырой ответ Fetch и создает структурированный экземпляр `,c.jsx(t.code,{children:`ApiErrorItem`}),`. Это основной метод для обработки сбоев API.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethodItem`}),` — HTTP-метод запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: Response`}),` — Сырой объект ответа Fetch.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<ApiErrorItem>`}),` — Структурированный объект ошибки, содержащий проанализированные детали.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`try {
  const response = await fetch('/api/user');
  if (!response.ok) {
    const errorItem = await ApiError.getItem(ApiMethodItem.get, response);
    console.error(errorItem.getMessage());
  }
} catch (e) {
  // Обработка сетевой ошибки
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};