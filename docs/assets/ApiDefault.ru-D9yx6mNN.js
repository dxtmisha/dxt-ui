import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ApiDefault - Данные API по умолчанию`}),`
`,c.jsx(n.h1,{id:`класс-apidefault`,children:`Класс ApiDefault`}),`
`,c.jsxs(n.p,{children:[`Класс для управления данными по умолчанию для API-запросов. Он позволяет устанавливать базовые параметры, которые должны быть включены в каждый запрос, поддерживая как стандартные объекты, так и `,c.jsx(n.code,{children:`FormData`}),`. Это полезно для централизованного определения общих полей, таких как токены, ID приложения или настройки локализации.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiDefault`}),` является `,c.jsx(n.strong,{children:`вспомогательным классом`}),`, предназначенным для управления значениями по умолчанию в запросах. В большинстве случаев рекомендуется определять их через параметр `,c.jsx(n.code,{children:`requestDefault`}),` в глобальной конфигурации `,c.jsx(n.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованные значения`}),` — Определите общие параметры один раз для всех вызовов API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка различных форматов`}),` — Бесшовно работает как с обычными объектами JavaScript, так и с `,c.jsx(n.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальное слияние`}),` — Объединяет значения по умолчанию с данными конкретного запроса, отдавая приоритет данным запроса при совпадении ключей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — Поддерживает цепочку вызовов при установке параметров.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.h4,{id:`request`,children:c.jsx(n.code,{children:`request`})}),`
`,c.jsxs(n.p,{children:[`Объединяет сохраненные данные по умолчанию с предоставленным объектом запроса или экземпляром `,c.jsx(n.code,{children:`FormData`}),`. Если входные данные являются объектом, метод возвращает новый объединенный объект. Если входные данные — `,c.jsx(n.code,{children:`FormData`}),`, недостающие ключи добавляются напрямую в экземпляр.`]}),`
`,c.jsxs(n.p,{children:[`При повторной отправке того же экземпляра `,c.jsx(n.code,{children:`FormData`}),` уже записанные поля сохраняют свои значения, включая параметры, добавленные при первой подготовке запроса.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request']`}),` — Исходные данные запроса (Object, FormData или String).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ApiFetch['request']`}),` — Трансформированные данные запроса.`]}),`
`,c.jsx(n.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Проверяет, были ли установлены какие-либо данные по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Record<string, unknown> | undefined`}),` — Возвращает текущий объект данных по умолчанию.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(request: ApiDefaultValue): this`}),` — Устанавливает данные по умолчанию для всех будущих запросов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h4,{id:`apidefaultvalue`,children:c.jsx(n.code,{children:`ApiDefaultValue`})}),`
`,c.jsx(n.p,{children:`Обычный объект, представляющий параметры по умолчанию.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key: string]: any`}),` — Пары ключе-значение, используемые по умолчанию.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};