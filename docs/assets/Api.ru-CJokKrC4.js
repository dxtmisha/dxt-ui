import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Api - Управление запросами (Static)`}),`
`,c.jsx(t.h1,{id:`класс-api`,children:`Класс Api`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Api`}),` является `,c.jsx(t.strong,{children:`основным классом (статическим)`}),` и служит главной точкой входа для управления HTTP-запросами. Он представляет собой статическую обертку над глобально управляемым `,c.jsx(t.code,{children:`ApiInstance`}),`, предоставляя чистый интерфейс на основе синглтона для стандартных сетевых операций.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический интерфейс`}),` — выполнение стандартных HTTP-операций (`,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`POST`}),` и т. д.) без необходимости ручного создания экземпляров.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальные хуки жизненного цикла`}),` — настройте подготовку и анализ запросов один раз для всего приложения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция в SSR`}),` — использует `,c.jsx(t.code,{children:`ServerStorage`}),` для управления изоляцией отдельных экземпляров во время рендеринга на стороне сервера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Упрощенная настройка`}),` — предоставляет унифицированный метод `,c.jsx(t.code,{children:`setConfig`}),` для одновременного применения нескольких слоев конфигурации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.p,{children:`Методы для выполнения физических сетевых запросов.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request<T>(pathRequest: string | ApiFetch): Promise<T>`}),` — Основной исполнитель; принимает строку пути или объект конфигурации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(request: ApiFetch): Promise<T>`}),` — Отправляет GET-запрос.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post<T>(request: ApiFetch): Promise<T>`}),` — Отправляет POST-запрос.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`put<T>(request: ApiFetch): Promise<T>`}),` — Отправляет PUT-запрос.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`patch<T>(request: ApiFetch): Promise<T>`}),` — Отправляет PATCH-запрос.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delete<T>(request: ApiFetch): Promise<T>`}),` — Отправляет DELETE-запрос.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLocalhost(): boolean`}),` — Проверяет, запущена ли среда на локальном сервере разработки.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): void`}),` — Изменяет базовый URL API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHeaders(headers: Record<string, string>): void`}),` — Устанавливает заголовки запроса по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRequestDefault(request: Record<string, any>): void`}),` — Устанавливает данные тела запроса по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPreparation(callback): void`}),` — Регистрирует хук, запускаемый перед каждым включенным запросом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnd(callback): void`}),` — Регистрирует хук, запускаемый после каждого включенного ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeout(timeout: number): void`}),` — Изменяет глобальный таймаут запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrigin(origin: string): void`}),` — Изменяет источник (протокол и домен) для базового URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setWrapper(wrapper): void`}),` — Устанавливает функцию-обертку для запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config?: ApiConfig): void`}),` — Применяет полный объект конфигурации.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`вспомогательные`,children:`Вспомогательные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): ApiStatus`}),` — Доступ к менеджеру статуса последнего запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(): ApiResponse`}),` — Доступ к менеджеру ответов/эмуляции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydration(): ApiHydration`}),` — Доступ к менеджеру гидратации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydrationScript(): string`}),` — Возвращает блок скрипта для гидратации SSR-клиент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrigin(): string`}),` — Возвращает базовый URL источника, объединенный с путем API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(path: string, api?: boolean): string`}),` — Возвращает полностью разрешенный URL с подстановкой плейсхолдеров `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),`, `,c.jsx(t.code,{children:`{language}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBody(request?, method?): string | FormData | undefined`}),` — Подготавливает тело запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBodyForGet(request, path?, method?): string`}),` — Подготавливает строку запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ApiInstance`}),` — Возвращает базовый объект `,c.jsx(t.code,{children:`ApiInstance`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`apiconfig`,children:`ApiConfig`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`urlRoot?: string`}),` — базовый URL для API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`origin?: string`}),` — протокол и домен для формирования базового URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: ApiHeadersValue`}),` — заголовки запроса по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requestDefault?: ApiDefaultValue`}),` — данные запроса по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — входной хук.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — выходной хук.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout?: number`}),` — глобальный таймаут в миллисекундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`devMode?: boolean`}),` — включить режим разработчика.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — функция-обертка для выполнения запросов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`прокси-архитектура`,children:`Прокси-архитектура`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Api`}),` работает как `,c.jsx(t.strong,{children:`статический прокси`}),`. Все вызовы методов перенаправляются на внутренний `,c.jsx(t.code,{children:`ApiInstance`}),`.`]}),`
`,c.jsx(t.h3,{id:`управление-экземпляром`,children:`Управление экземпляром`}),`
`,c.jsxs(t.p,{children:[`Внутренний менеджер хранится в `,c.jsx(t.code,{children:`ServerStorage`}),` под уникальным ключом (`,c.jsx(t.code,{children:`__ui:api-instance__`}),`). Эта архитектура решает две основные проблемы:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Потокобезопасность в SSR`}),`: Во время рендеринга на стороне сервера `,c.jsx(t.code,{children:`ServerStorage`}),` гарантирует, что каждый входящий запрос имеет свою собственную изолированную конфигурацию и состояние API, предотвращая утечку данных между пользователями.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Простота синглтона на клиенте`}),`: На стороне клиента он ведет себя как настоящий синглтон, позволяя настроить API в точке входа и использовать его где угодно без передачи экземпляров.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`делегирование`,children:`Делегирование`}),`
`,c.jsxs(t.p,{children:[`Хотя `,c.jsx(t.code,{children:`Api`}),` является предпочтительным интерфейсом для стандартной логики приложения, основная логика (повторы, гидратация, джиттер) находится внутри `,c.jsx(t.code,{children:`ApiInstance`}),`. Для сложных сценариев, включающих несколько базовых URL-адресов или разные наборы заголовков одновременно, вы можете создавать экземпляры `,c.jsx(t.code,{children:`ApiInstance`}),` напрямую.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};