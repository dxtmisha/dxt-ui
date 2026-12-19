import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ApiHydration - Гидратация данных API`}),`
`,c.jsx(n.h1,{id:`класс-apihydration`,children:`Класс ApiHydration`}),`
`,c.jsx(n.p,{children:`Класс для сбора данных API для гидратации на стороне клиента во время SSR (Server-Side Rendering). Он позволяет серверу захватывать ответы API во время начальной отрисовки и передавать их клиенту, предотвращая избыточные сетевые запросы при инициализации приложения в браузере.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiHydration`}),` является `,c.jsx(n.strong,{children:`вспомогательным классом`}),`, предназначенным для управления данными SSR. В большинстве случаев рекомендуется взаимодействовать с гидратацией через глобальный объект `,c.jsx(n.code,{children:`Api`}),`, используя такие методы, как `,c.jsx(n.code,{children:`Api.getHydrationScript()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизация SSR`}),` — сокращает количество запросов после загрузки страницы за счет повторного использования серверных данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Захват данных`}),` — автоматически собирает успешные ответы API, помеченные для глобального использования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Внедрение в HTML`}),` — генерирует безопасный тег `,c.jsx(n.code,{children:`<script>`}),` с JSON-сериализованными данными для вставки в документ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация с клиентом`}),` — позволяет `,c.jsx(n.code,{children:`ApiResponse`}),` автоматически загружать гидрированные данные на стороне клиента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.h4,{id:`toclient`,children:c.jsx(n.code,{children:`toClient`})}),`
`,c.jsxs(n.p,{children:[`Сохраняет ответ API для гидратации на стороне клиента. Этот метод выполняется только на сервере и только для запросов, где `,c.jsx(n.code,{children:`global`}),` установлен в true.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — Конфигурация запроса API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: T`}),` — Данные ответа, которые будут переданы клиенту.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`tostring`,children:c.jsx(n.code,{children:`toString`})}),`
`,c.jsxs(n.p,{children:[`Возвращает строковое представление захваченных данных гидратации, обернутое в безопасный тег `,c.jsx(n.code,{children:`<script>`}),` с уникальным ID.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Отформатированный HTML-тег скрипта.`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initResponse(response: ApiResponse): void`}),` — Инициализирует экземпляр `,c.jsx(n.code,{children:`ApiResponse`}),` данными гидратации, если код выполняется в среде DOM.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h4,{id:`apihydrationlist`,children:c.jsx(n.code,{children:`ApiHydrationList`})}),`
`,c.jsx(n.p,{children:`Список захваченных ответов API для гидратации.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — Путь эндпоинта API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethod`}),` — Используемый HTTP-метод.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request']`}),` — Данные запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — Режим разворачивания ответа для сопоставления. В новых записях используется `,c.jsx(n.code,{children:`true`}),`, если запрос не задаёт `,c.jsx(n.code,{children:`toData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: any`}),` — Данные ответа сервера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`руководство-механика-гидратации`,children:`Руководство: Механика гидратации`}),`
`,c.jsx(n.p,{children:`Следующие правила и условия определяют, как система гидратации захватывает и передает данные между сервером и браузером:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Флаг global`}),` — захватываются только те запросы, у которых свойство `,c.jsx(n.code,{children:`global`}),` в конфигурации установлено в `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая обработка`}),` — флаг `,c.jsx(n.code,{children:`global`}),` автоматически устанавливается в `,c.jsx(n.code,{children:`true`}),` для всех `,c.jsx(n.code,{children:`GET`}),`-запросов. Другие методы требуют явного включения вручную.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Серверное выполнение`}),` — захват данных происходит исключительно на стороне сервера (где `,c.jsx(n.code,{children:`isDomRuntime()`}),` возвращает false).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};