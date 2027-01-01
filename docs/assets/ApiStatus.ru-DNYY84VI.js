import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiStatus - Управление статусом API`}),`
`,c.jsx(t.h1,{id:`класс-apistatus`,children:`Класс ApiStatus`}),`
`,c.jsx(t.p,{children:`Класс, предназначенный для отслеживания и управления состоянием API-запроса. Он надежно хранит текущий HTTP-статус, сообщения об ошибках и тело ответа, позволяя приложениям реагировать на изменения в реальном времени с помощью абстракций состояния.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiStatus`}),` является `,c.jsx(t.strong,{children:`вспомогательным классом`}),`, предназначенным для отслеживания состояний запросов. В большинстве случаев рекомендуется взаимодействовать со статусом запроса через свойство `,c.jsx(t.code,{children:`status`}),` результата `,c.jsx(t.code,{children:`ApiInstance`}),` или глобальный цикл выполнения `,c.jsx(t.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованное состояние`}),` — содержит всё, что связано с результатом вызова API: HTTP-статус, пользовательские тексты, необработанные данные ответа и сгенерированные сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — сеттеры возвращают `,c.jsx(t.code,{children:`this`}),`, что позволяет элегантно выстраивать цепочки изменений состояния.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое извлечение сообщений`}),` — интеллектуально пытается разобрать и извлечь человекочитаемые поля `,c.jsx(t.code,{children:`message`}),` напрямую из структурированных ответов сервера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse<T = unknown>(): T | undefined`}),` — Возвращает необработанный объем данных из последнего успешного запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessage(): string`}),` — Возвращает сообщение сервера, извлеченное из успешного ответа, или сообщение, установленное вручную.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ApiStatusItem | undefined`}),` — Возвращает полный объект данных статуса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string | undefined`}),` — Возвращает строковый код статуса выполнения из ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): number | undefined`}),` — Возвращает код HTTP-статуса (например, `,c.jsx(t.code,{children:`200`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatusText(): string | undefined`}),` — Возвращает текст статуса (например, `,c.jsx(t.code,{children:`"OK"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatusType(): ApiStatusType | undefined`}),` — Возвращает последний тип валидации статуса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getError(): string | undefined`}),` — Возвращает записанное сообщение об ошибке.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(data: ApiStatusItem): this`}),` — Устанавливает несколько полей статуса одновременно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setStatus(status?: number, statusText?: string): this`}),` — Устанавливает код и текст HTTP-статуса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setError(error?: string): this`}),` — Записывает строку сообщения об ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastCode(code?: string): this`}),` — Устанавливает последний код выполнения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastResponse(response?: unknown): this`}),` — Записывает ответ сервера и автоматически извлекает `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`code`}),` и `,c.jsx(t.code,{children:`status`}),`, если они есть.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastStatus(status?: ApiStatusType): this`}),` — Устанавливает пользовательский тип статуса API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastMessage(message?: string): this`}),` — Явно записывает сообщение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Сбрасывает все данные элемента статуса.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h4,{id:`apistatusitem`,children:c.jsx(t.code,{children:`ApiStatusItem`})}),`
`,c.jsx(t.p,{children:`Полное представление статуса запроса.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: number`}),` — Код HTTP-статуса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusText?: string`}),` — Текст HTTP-статуса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: string`}),` — Сообщение об ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastResponse?: any`}),` — Данные последнего ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastStatus?: ApiStatusType`}),` — Последний тип статуса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastCode?: string`}),` — Последний код ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastMessage?: string`}),` — Последнее сообщение.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};