import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/Api - Управление запросами (Static)`}),`
`,c.jsx(n.h1,{id:`класс-api`,children:`Класс Api`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Api`}),` является `,c.jsx(n.strong,{children:`основным классом (статическим)`}),` и служит главной точкой входа для управления HTTP-запросами. Он представляет собой статическую обертку над глобально управляемым `,c.jsx(n.code,{children:`ApiInstance`}),`, предоставляя чистый интерфейс на основе синглтона для стандартных сетевых операций.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический интерфейс`}),` — выполнение стандартных HTTP-операций (`,c.jsx(n.code,{children:`GET`}),`, `,c.jsx(n.code,{children:`POST`}),` и т. д.) без необходимости ручного создания экземпляров.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальные хуки жизненного цикла`}),` — настройте подготовку и анализ запросов один раз для всего приложения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция в SSR`}),` — использует `,c.jsx(n.code,{children:`ServerStorage`}),` для управления изоляцией отдельных экземпляров во время рендеринга на стороне сервера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Упрощенная настройка`}),` — предоставляет унифицированный метод `,c.jsx(n.code,{children:`setConfig`}),` для одновременного применения нескольких слоев конфигурации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.p,{children:`Методы для выполнения физических сетевых запросов.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request<T>(pathRequest: string | ApiFetch): Promise<T>`}),` — Основной исполнитель; принимает строку пути или объект конфигурации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(request: ApiFetch): Promise<T>`}),` — Отправляет GET-запрос.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`post<T>(request: ApiFetch): Promise<T>`}),` — Отправляет POST-запрос.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`put<T>(request: ApiFetch): Promise<T>`}),` — Отправляет PUT-запрос.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`patch<T>(request: ApiFetch): Promise<T>`}),` — Отправляет PATCH-запрос.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delete<T>(request: ApiFetch): Promise<T>`}),` — Отправляет DELETE-запрос.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLocalhost(): boolean`}),` — Проверяет, запущена ли среда на локальном сервере разработки.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): void`}),` — Изменяет базовый URL API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHeaders(headers: Record<string, string>): void`}),` — Устанавливает заголовки запроса по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRequestDefault(request: Record<string, any>): void`}),` — Устанавливает данные тела запроса по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPreparation(callback): void`}),` — Регистрирует хук, запускаемый перед каждым включенным запросом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnd(callback): void`}),` — Регистрирует хук, запускаемый после каждого включенного ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeout(timeout: number): void`}),` — Изменяет глобальный таймаут запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOrigin(origin: string): void`}),` — Изменяет источник (протокол и домен) для базового URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setWrapper(wrapper): void`}),` — Устанавливает функцию-обертку для запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConfig(config?: ApiConfig): void`}),` — Применяет полный объект конфигурации.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`вспомогательные`,children:`Вспомогательные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): ApiStatus`}),` — Доступ к менеджеру статуса последнего запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse(): ApiResponse`}),` — Доступ к менеджеру ответов/эмуляции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHydration(): ApiHydration`}),` — Доступ к менеджеру гидратации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHydrationScript(): string`}),` — Возвращает блок скрипта для гидратации SSR-клиент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOrigin(): string`}),` — Возвращает базовый URL источника, объединенный с путем API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(path: string, api?: boolean): string`}),` — Возвращает полностью разрешенный URL с подстановкой плейсхолдеров `,c.jsx(n.code,{children:`{locale}`}),`, `,c.jsx(n.code,{children:`{country}`}),`, `,c.jsx(n.code,{children:`{language}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBody(request?, method?): string | FormData | undefined`}),` — Подготавливает тело запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBodyForGet(request, path?, method?): string`}),` — Подготавливает строку запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): ApiInstance`}),` — Возвращает базовый объект `,c.jsx(n.code,{children:`ApiInstance`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`apiconfig`,children:`ApiConfig`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`urlRoot?: string`}),` — базовый URL для API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`origin?: string`}),` — протокол и домен для формирования базового URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: ApiHeadersValue`}),` — заголовки запроса по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requestDefault?: ApiDefaultValue`}),` — данные запроса по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — входной хук.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — выходной хук.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeout?: number`}),` — глобальный таймаут в миллисекундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`devMode?: boolean`}),` — включить режим разработчика.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — функция-обертка для выполнения запросов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`прокси-архитектура`,children:`Прокси-архитектура`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Api`}),` работает как `,c.jsx(n.strong,{children:`статический прокси`}),`. Все вызовы методов перенаправляются на внутренний `,c.jsx(n.code,{children:`ApiInstance`}),`.`]}),`
`,c.jsx(n.h3,{id:`управление-экземпляром`,children:`Управление экземпляром`}),`
`,c.jsxs(n.p,{children:[`Внутренний менеджер хранится в `,c.jsx(n.code,{children:`ServerStorage`}),` под уникальным ключом (`,c.jsx(n.code,{children:`__ui:api-instance__`}),`). Эта архитектура решает две основные проблемы:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Потокобезопасность в SSR`}),`: Во время рендеринга на стороне сервера `,c.jsx(n.code,{children:`ServerStorage`}),` гарантирует, что каждый входящий запрос имеет свою собственную изолированную конфигурацию и состояние API, предотвращая утечку данных между пользователями.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Простота синглтона на клиенте`}),`: На стороне клиента он ведет себя как настоящий синглтон, позволяя настроить API в точке входа и использовать его где угодно без передачи экземпляров.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`делегирование`,children:`Делегирование`}),`
`,c.jsxs(n.p,{children:[`Хотя `,c.jsx(n.code,{children:`Api`}),` является предпочтительным интерфейсом для стандартной логики приложения, основная логика (повторы, гидратация, джиттер) находится внутри `,c.jsx(n.code,{children:`ApiInstance`}),`. Для сложных сценариев, включающих несколько базовых URL-адресов или разные наборы заголовков одновременно, вы можете создавать экземпляры `,c.jsx(n.code,{children:`ApiInstance`}),` напрямую.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};