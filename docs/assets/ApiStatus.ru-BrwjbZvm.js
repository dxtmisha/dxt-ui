import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ApiStatus - Управление статусом API`}),`
`,c.jsx(n.h1,{id:`класс-apistatus`,children:`Класс ApiStatus`}),`
`,c.jsx(n.p,{children:`Класс, предназначенный для отслеживания и управления состоянием API-запроса. Он надежно хранит текущий HTTP-статус, сообщения об ошибках и тело ответа, позволяя приложениям реагировать на изменения в реальном времени с помощью абстракций состояния.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiStatus`}),` является `,c.jsx(n.strong,{children:`вспомогательным классом`}),`, предназначенным для отслеживания состояний запросов. В большинстве случаев рекомендуется взаимодействовать со статусом запроса через свойство `,c.jsx(n.code,{children:`status`}),` результата `,c.jsx(n.code,{children:`ApiInstance`}),` или глобальный цикл выполнения `,c.jsx(n.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованное состояние`}),` — содержит всё, что связано с результатом вызова API: HTTP-статус, пользовательские тексты, необработанные данные ответа и сгенерированные сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — сеттеры возвращают `,c.jsx(n.code,{children:`this`}),`, что позволяет элегантно выстраивать цепочки изменений состояния.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое извлечение сообщений`}),` — интеллектуально пытается разобрать и извлечь человекочитаемые поля `,c.jsx(n.code,{children:`message`}),` напрямую из структурированных ответов сервера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse<T = unknown>(): T | undefined`}),` — Возвращает необработанный объем данных из последнего успешного запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessage(): string`}),` — Возвращает сообщение сервера, извлеченное из успешного ответа, или сообщение, установленное вручную.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ApiStatusItem | undefined`}),` — Возвращает полный объект данных статуса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string | undefined`}),` — Возвращает строковый код статуса выполнения из ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): number | undefined`}),` — Возвращает код HTTP-статуса (например, `,c.jsx(n.code,{children:`200`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatusText(): string | undefined`}),` — Возвращает текст статуса (например, `,c.jsx(n.code,{children:`"OK"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatusType(): ApiStatusType | undefined`}),` — Возвращает последний тип валидации статуса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getError(): string | undefined`}),` — Возвращает записанное сообщение об ошибке.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(data: ApiStatusItem): this`}),` — Устанавливает несколько полей статуса одновременно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setStatus(status?: number, statusText?: string): this`}),` — Устанавливает код и текст HTTP-статуса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setError(error?: string): this`}),` — Записывает строку сообщения об ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastCode(code?: string): this`}),` — Устанавливает последний код выполнения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastResponse(response?: unknown): this`}),` — Записывает ответ сервера и автоматически извлекает `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`code`}),` и `,c.jsx(n.code,{children:`status`}),`, если они есть.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastStatus(status?: ApiStatusType): this`}),` — Устанавливает пользовательский тип статуса API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastMessage(message?: string): this`}),` — Явно записывает сообщение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Сбрасывает все данные элемента статуса.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h4,{id:`apistatusitem`,children:c.jsx(n.code,{children:`ApiStatusItem`})}),`
`,c.jsx(n.p,{children:`Полное представление статуса запроса.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: number`}),` — Код HTTP-статуса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`statusText?: string`}),` — Текст HTTP-статуса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: string`}),` — Сообщение об ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastResponse?: any`}),` — Данные последнего ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastStatus?: ApiStatusType`}),` — Последний тип статуса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastCode?: string`}),` — Последний код ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastMessage?: string`}),` — Последнее сообщение.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};