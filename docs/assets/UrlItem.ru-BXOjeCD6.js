import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/UrlItem - Управление URL`}),`
`,c.jsx(n.h1,{id:`класс-urlitem`,children:`Класс UrlItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`UrlItem`}),` представляет собой `,c.jsx(n.strong,{children:`изоморфный утилитарный класс`}),` для парсинга, управления и обновления URL-адресов как на стороне клиента (DOM), так и на стороне сервера (SSR). Он инкапсулирует стандартный объект `,c.jsx(n.code,{children:`URL`}),`, предоставляя чистые геттеры свойств только для чтения и вспомогательные методы для работы с параметрами запроса.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоморфная поддержка`}),` — автоматически определяет базовый URL-адрес в зависимости от среды выполнения (window.location в браузере, localhost при серверном рендеринге).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция запросов в SSR`}),` — предоставляет метод `,c.jsx(n.code,{children:`getInstance()`}),`, поддерживаемый `,c.jsx(n.code,{children:`ServerStorage`}),`, для изоляции контекстов URL внутри каждого потока запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Вспомогательные методы параметров`}),` — предоставляет чистые методы с поддержкой цепочки вызовов (chaining) для проверки, получения, установки или удаления параметров запроса без ручного форматирования строки поиска.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`аксессоры`,children:`Аксессоры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get href(): string`}),` — Возвращает полную строку URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get protocol(): string`}),` — Возвращает протокол, включая двоеточие на конце.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get username(): string`}),` — Возвращает имя пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get password(): string`}),` — Возвращает пароль.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get host(): string`}),` — Возвращает хост (имя хоста и порт).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get hostname(): string`}),` — Возвращает имя хоста (без порта).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get port(): string`}),` — Возвращает порт.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get pathname(): string`}),` — Возвращает путь к ресурсу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get search(): string`}),` — Возвращает строку запроса, включая ведущий вопросительный знак.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get searchParams(): URLSearchParams`}),` — Возвращает стандартный объект `,c.jsx(n.code,{children:`URLSearchParams`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get hash(): string`}),` — Возвращает хеш-строку, включая ведущий знак решетки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get origin(): string`}),` — Возвращает источник URL (только для чтения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParam(name: string): string | undefined`}),` — Возвращает значение параметра запроса или `,c.jsx(n.code,{children:`undefined`}),`, если параметр не найден.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParams(): Record<string, unknown>`}),` — Возвращает все параметры запроса в виде объекта с преобразованными типами.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasParam(name: string): boolean`}),` — Проверяет, существует ли указанный параметр запроса.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(url?: string | URL | null): this`}),` — Обновляет значение URL (безопасно откатывается к базовому URL среды выполнения, если `,c.jsx(n.code,{children:`url`}),` не передан или некорректен).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setParam(name: string, value: string | number | boolean): this`}),` — Устанавливает значение параметра запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setParams(params: Record<string, unknown>): this`}),` — Заменяет все параметры запроса на указанный объект.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`deleteParam(name: string): this`}),` — Удаляет параметр запроса.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Ошибки разбора URL передаются в `,c.jsx(n.code,{children:`ErrorCenter`}),` как `,c.jsx(n.code,{children:`transformation/error`}),`. Диагностика содержит операцию, этап обработки (`,c.jsx(n.code,{children:`input`}),` или `,c.jsx(n.code,{children:`fallback`}),`) и имя ошибки, без исходного URL и текста исключения. Если резервный URL среды выполнения тоже некорректен, `,c.jsx(n.code,{children:`set()`}),` использует `,c.jsx(n.code,{children:`http://localhost/`}),`.`]}),`
`,c.jsx(n.h3,{id:`вспомогательные`,children:`Вспомогательные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstance(): UrlItem`}),` — Возвращает изолированный в рамках запроса экземпляр UrlItem.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toString(): string`}),` — Преобразует экземпляр Url в его строковое представление.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): string`}),` — Преобразует экземпляр Url в строковое представление JSON.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-в-ssr`,children:`Архитектура в SSR`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`UrlItem`}),` обеспечивает изолированное управление экземплярами в рамках запроса с помощью `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h3,{id:`управление-экземпляром`,children:`Управление экземпляром`}),`
`,c.jsxs(n.p,{children:[`При вызове `,c.jsx(n.code,{children:`UrlItem.getInstance()`}),` класс извлекает или инициализирует экземпляр, хранящийся в `,c.jsx(n.code,{children:`ServerStorage`}),` под уникальным ключом (`,c.jsx(n.code,{children:`__ui:url-item__`}),`). Эта архитектура решает две основные проблемы:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Потокобезопасность в SSR`}),`: Во время серверного рендеринга несколько серверных запросов выполняются одновременно. `,c.jsx(n.code,{children:`ServerStorage`}),` гарантирует, что каждый запрос имеет свой собственный изолированный контекст `,c.jsx(n.code,{children:`UrlItem`}),`, предотвращая утечку параметров запроса между сессиями пользователей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Простота синглтона на клиенте`}),`: На стороне клиента класс ведет себя как настоящий синглтон, позволяя компонентам глобально читать и обновлять параметры URL.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};