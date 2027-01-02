import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/UrlItem - Управление URL`}),`
`,c.jsx(t.h1,{id:`класс-urlitem`,children:`Класс UrlItem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`UrlItem`}),` представляет собой `,c.jsx(t.strong,{children:`изоморфный утилитарный класс`}),` для парсинга, управления и обновления URL-адресов как на стороне клиента (DOM), так и на стороне сервера (SSR). Он инкапсулирует стандартный объект `,c.jsx(t.code,{children:`URL`}),`, предоставляя чистые геттеры свойств только для чтения и вспомогательные методы для работы с параметрами запроса.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоморфная поддержка`}),` — автоматически определяет базовый URL-адрес в зависимости от среды выполнения (window.location в браузере, localhost при серверном рендеринге).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция запросов в SSR`}),` — предоставляет метод `,c.jsx(t.code,{children:`getInstance()`}),`, поддерживаемый `,c.jsx(t.code,{children:`ServerStorage`}),`, для изоляции контекстов URL внутри каждого потока запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Вспомогательные методы параметров`}),` — предоставляет чистые методы с поддержкой цепочки вызовов (chaining) для проверки, получения, установки или удаления параметров запроса без ручного форматирования строки поиска.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`аксессоры`,children:`Аксессоры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get href(): string`}),` — Возвращает полную строку URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get protocol(): string`}),` — Возвращает протокол, включая двоеточие на конце.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get username(): string`}),` — Возвращает имя пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get password(): string`}),` — Возвращает пароль.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get host(): string`}),` — Возвращает хост (имя хоста и порт).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get hostname(): string`}),` — Возвращает имя хоста (без порта).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get port(): string`}),` — Возвращает порт.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get pathname(): string`}),` — Возвращает путь к ресурсу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get search(): string`}),` — Возвращает строку запроса, включая ведущий вопросительный знак.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get searchParams(): URLSearchParams`}),` — Возвращает стандартный объект `,c.jsx(t.code,{children:`URLSearchParams`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get hash(): string`}),` — Возвращает хеш-строку, включая ведущий знак решетки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get origin(): string`}),` — Возвращает источник URL (только для чтения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParam(name: string): string | undefined`}),` — Возвращает значение параметра запроса или `,c.jsx(t.code,{children:`undefined`}),`, если параметр не найден.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParams(): Record<string, unknown>`}),` — Возвращает все параметры запроса в виде объекта с преобразованными типами.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasParam(name: string): boolean`}),` — Проверяет, существует ли указанный параметр запроса.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(url?: string | URL | null): this`}),` — Обновляет значение URL (безопасно откатывается к базовому URL среды выполнения, если `,c.jsx(t.code,{children:`url`}),` не передан или некорректен).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setParam(name: string, value: string | number | boolean): this`}),` — Устанавливает значение параметра запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setParams(params: Record<string, unknown>): this`}),` — Заменяет все параметры запроса на указанный объект.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`deleteParam(name: string): this`}),` — Удаляет параметр запроса.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Ошибки разбора URL передаются в `,c.jsx(t.code,{children:`ErrorCenter`}),` как `,c.jsx(t.code,{children:`transformation/error`}),`. Диагностика содержит операцию, этап обработки (`,c.jsx(t.code,{children:`input`}),` или `,c.jsx(t.code,{children:`fallback`}),`) и имя ошибки, без исходного URL и текста исключения. Если резервный URL среды выполнения тоже некорректен, `,c.jsx(t.code,{children:`set()`}),` использует `,c.jsx(t.code,{children:`http://localhost/`}),`.`]}),`
`,c.jsx(t.h3,{id:`вспомогательные`,children:`Вспомогательные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstance(): UrlItem`}),` — Возвращает изолированный в рамках запроса экземпляр UrlItem.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toString(): string`}),` — Преобразует экземпляр Url в его строковое представление.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): string`}),` — Преобразует экземпляр Url в строковое представление JSON.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-в-ssr`,children:`Архитектура в SSR`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`UrlItem`}),` обеспечивает изолированное управление экземплярами в рамках запроса с помощью `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h3,{id:`управление-экземпляром`,children:`Управление экземпляром`}),`
`,c.jsxs(t.p,{children:[`При вызове `,c.jsx(t.code,{children:`UrlItem.getInstance()`}),` класс извлекает или инициализирует экземпляр, хранящийся в `,c.jsx(t.code,{children:`ServerStorage`}),` под уникальным ключом (`,c.jsx(t.code,{children:`__ui:url-item__`}),`). Эта архитектура решает две основные проблемы:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Потокобезопасность в SSR`}),`: Во время серверного рендеринга несколько серверных запросов выполняются одновременно. `,c.jsx(t.code,{children:`ServerStorage`}),` гарантирует, что каждый запрос имеет свой собственный изолированный контекст `,c.jsx(t.code,{children:`UrlItem`}),`, предотвращая утечку параметров запроса между сессиями пользователей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Простота синглтона на клиенте`}),`: На стороне клиента класс ведет себя как настоящий синглтон, позволяя компонентам глобально читать и обновлять параметры URL.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};