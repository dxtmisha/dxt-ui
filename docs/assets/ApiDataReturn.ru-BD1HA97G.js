import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ApiDataReturn - Обработка данных ответа API`}),`
`,c.jsx(n.h1,{id:`класс-apidatareturn`,children:`Класс ApiDataReturn`}),`
`,c.jsx(n.p,{children:`Класс для обработки и подготовки данных, полученных в результате запроса к API. Он преобразует необработанные данные ответа в структурированный формат, извлекает метаданные и сопоставляет содержимое в соответствии с запрошенной конфигурацией.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiDataReturn`}),` является `,c.jsx(n.strong,{children:`вспомогательным классом`}),`, предназначенным для обработки и форматирования данных ответа API. В большинстве случаев рекомендуется взаимодействовать с результатами через ответ, возвращаемый методами `,c.jsx(n.code,{children:`ApiInstance`}),` или глобальным объектом `,c.jsx(n.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматический парсинг`}),` — разбирает `,c.jsx(n.code,{children:`application/json`}),` и медиа-типы с суффиксом `,c.jsx(n.code,{children:`+json`}),` как JSON, включая `,c.jsx(n.code,{children:`application/vnd.api+json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация данных`}),` — гарантирует, что возвращаемый объект соответствует согласованной структуре, даже если ответ сервера различается.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Извлечение метаданных`}),` — автоматически извлекает общие поля, такие как `,c.jsx(n.code,{children:`success`}),`, `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`code`}),` и `,c.jsx(n.code,{children:`message`}),`, из корня ответа и объединяет их с объектом данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкая конфигурация`}),` — поддерживает пользовательскую логику обработки через `,c.jsx(n.code,{children:`queryReturn`}),` и управляет развертыванием поля `,c.jsx(n.code,{children:`data`}),` с помощью `,c.jsx(n.code,{children:`toData`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`неудачные-ответы`,children:`Неудачные ответы`}),`
`,c.jsxs(n.p,{children:[`Если корневое значение после разбора равно `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`0`}),` или `,c.jsx(n.code,{children:`""`}),`, метод `,c.jsx(n.code,{children:`get()`}),` возвращает `,c.jsx(n.code,{children:`{ success: false }`}),`. Запрос через `,c.jsx(n.code,{children:`ApiInstance`}),` возвращает этот флаг вместе с обычными HTTP-метаданными. `,c.jsx(n.code,{children:`isApiSuccess()`}),` возвращает `,c.jsx(n.code,{children:`false`}),` даже при HTTP 200.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async init(): Promise<this>`}),` — Инициализирует класс, считывая и анализируя данные из объекта ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ApiData<T>`}),` — Возвращает обработанные и отформатированные данные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAndStatus(status: ApiStatus): ApiData<T>`}),` — Возвращает обработанные данные с внедренным объектом `,c.jsx(n.code,{children:`statusObject`}),` из предоставленного экземпляра статуса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getData(): ApiData<T> | undefined`}),` — Возвращает исходные, неотформатированные данные, как они были изначально считаны из ответа.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`внутренняя-логика-protected`,children:`Внутренняя логика (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readData(): Promise<ApiData<T>>`}),` — Низкоуровневый метод, который считывает тело ответа и парсит его как JSON или текст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initData(): ApiData<T>`}),` — Форматирует необработанные данные в соответствии с конфигурацией, обрабатывая развертывание свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initItem(data: Record<string, unknown>): ApiData<T>`}),` — Переносит поля метаданных из корня ответа в основной объект данных.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};