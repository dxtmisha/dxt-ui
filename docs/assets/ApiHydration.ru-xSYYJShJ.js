import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiHydration - Гидратация данных API`}),`
`,c.jsx(t.h1,{id:`класс-apihydration`,children:`Класс ApiHydration`}),`
`,c.jsx(t.p,{children:`Класс для сбора данных API для гидратации на стороне клиента во время SSR (Server-Side Rendering). Он позволяет серверу захватывать ответы API во время начальной отрисовки и передавать их клиенту, предотвращая избыточные сетевые запросы при инициализации приложения в браузере.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiHydration`}),` является `,c.jsx(t.strong,{children:`вспомогательным классом`}),`, предназначенным для управления данными SSR. В большинстве случаев рекомендуется взаимодействовать с гидратацией через глобальный объект `,c.jsx(t.code,{children:`Api`}),`, используя такие методы, как `,c.jsx(t.code,{children:`Api.getHydrationScript()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизация SSR`}),` — сокращает количество запросов после загрузки страницы за счет повторного использования серверных данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Захват данных`}),` — автоматически собирает успешные ответы API, помеченные для глобального использования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Внедрение в HTML`}),` — генерирует безопасный тег `,c.jsx(t.code,{children:`<script>`}),` с JSON-сериализованными данными для вставки в документ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация с клиентом`}),` — позволяет `,c.jsx(t.code,{children:`ApiResponse`}),` автоматически загружать гидрированные данные на стороне клиента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`toclient`,children:c.jsx(t.code,{children:`toClient`})}),`
`,c.jsxs(t.p,{children:[`Сохраняет ответ API для гидратации на стороне клиента. Этот метод выполняется только на сервере и только для запросов, где `,c.jsx(t.code,{children:`global`}),` установлен в true.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — Конфигурация запроса API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: T`}),` — Данные ответа, которые будут переданы клиенту.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`tostring`,children:c.jsx(t.code,{children:`toString`})}),`
`,c.jsxs(t.p,{children:[`Возвращает строковое представление захваченных данных гидратации, обернутое в безопасный тег `,c.jsx(t.code,{children:`<script>`}),` с уникальным ID.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Отформатированный HTML-тег скрипта.`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initResponse(response: ApiResponse): void`}),` — Инициализирует экземпляр `,c.jsx(t.code,{children:`ApiResponse`}),` данными гидратации, если код выполняется в среде DOM.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h4,{id:`apihydrationlist`,children:c.jsx(t.code,{children:`ApiHydrationList`})}),`
`,c.jsx(t.p,{children:`Список захваченных ответов API для гидратации.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Путь эндпоинта API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethod`}),` — Используемый HTTP-метод.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: ApiFetch['request']`}),` — Данные запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — Режим разворачивания ответа для сопоставления. В новых записях используется `,c.jsx(t.code,{children:`true`}),`, если запрос не задаёт `,c.jsx(t.code,{children:`toData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: any`}),` — Данные ответа сервера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`руководство-механика-гидратации`,children:`Руководство: Механика гидратации`}),`
`,c.jsx(t.p,{children:`Следующие правила и условия определяют, как система гидратации захватывает и передает данные между сервером и браузером:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Флаг global`}),` — захватываются только те запросы, у которых свойство `,c.jsx(t.code,{children:`global`}),` в конфигурации установлено в `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая обработка`}),` — флаг `,c.jsx(t.code,{children:`global`}),` автоматически устанавливается в `,c.jsx(t.code,{children:`true`}),` для всех `,c.jsx(t.code,{children:`GET`}),`-запросов. Другие методы требуют явного включения вручную.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Серверное выполнение`}),` — захват данных происходит исключительно на стороне сервера (где `,c.jsx(t.code,{children:`isDomRuntime()`}),` возвращает false).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};