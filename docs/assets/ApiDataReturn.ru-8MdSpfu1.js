import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiDataReturn - Обработка данных ответа API`}),`
`,c.jsx(t.h1,{id:`класс-apidatareturn`,children:`Класс ApiDataReturn`}),`
`,c.jsx(t.p,{children:`Класс для обработки и подготовки данных, полученных в результате запроса к API. Он преобразует необработанные данные ответа в структурированный формат, извлекает метаданные и сопоставляет содержимое в соответствии с запрошенной конфигурацией.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiDataReturn`}),` является `,c.jsx(t.strong,{children:`вспомогательным классом`}),`, предназначенным для обработки и форматирования данных ответа API. В большинстве случаев рекомендуется взаимодействовать с результатами через ответ, возвращаемый методами `,c.jsx(t.code,{children:`ApiInstance`}),` или глобальным объектом `,c.jsx(t.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматический парсинг`}),` — разбирает `,c.jsx(t.code,{children:`application/json`}),` и медиа-типы с суффиксом `,c.jsx(t.code,{children:`+json`}),` как JSON, включая `,c.jsx(t.code,{children:`application/vnd.api+json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация данных`}),` — гарантирует, что возвращаемый объект соответствует согласованной структуре, даже если ответ сервера различается.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Извлечение метаданных`}),` — автоматически извлекает общие поля, такие как `,c.jsx(t.code,{children:`success`}),`, `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`code`}),` и `,c.jsx(t.code,{children:`message`}),`, из корня ответа и объединяет их с объектом данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкая конфигурация`}),` — поддерживает пользовательскую логику обработки через `,c.jsx(t.code,{children:`queryReturn`}),` и управляет развертыванием поля `,c.jsx(t.code,{children:`data`}),` с помощью `,c.jsx(t.code,{children:`toData`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`неудачные-ответы`,children:`Неудачные ответы`}),`
`,c.jsxs(t.p,{children:[`Если корневое значение после разбора равно `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`0`}),` или `,c.jsx(t.code,{children:`""`}),`, метод `,c.jsx(t.code,{children:`get()`}),` возвращает `,c.jsx(t.code,{children:`{ success: false }`}),`. Запрос через `,c.jsx(t.code,{children:`ApiInstance`}),` возвращает этот флаг вместе с обычными HTTP-метаданными. `,c.jsx(t.code,{children:`isApiSuccess()`}),` возвращает `,c.jsx(t.code,{children:`false`}),` даже при HTTP 200.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async init(): Promise<this>`}),` — Инициализирует класс, считывая и анализируя данные из объекта ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ApiData<T>`}),` — Возвращает обработанные и отформатированные данные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAndStatus(status: ApiStatus): ApiData<T>`}),` — Возвращает обработанные данные с внедренным объектом `,c.jsx(t.code,{children:`statusObject`}),` из предоставленного экземпляра статуса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getData(): ApiData<T> | undefined`}),` — Возвращает исходные, неотформатированные данные, как они были изначально считаны из ответа.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`внутренняя-логика-protected`,children:`Внутренняя логика (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readData(): Promise<ApiData<T>>`}),` — Низкоуровневый метод, который считывает тело ответа и парсит его как JSON или текст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initData(): ApiData<T>`}),` — Форматирует необработанные данные в соответствии с конфигурацией, обрабатывая развертывание свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initItem(data: Record<string, unknown>): ApiData<T>`}),` — Переносит поля метаданных из корня ответа в основной объект данных.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};