import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiDefault - Данные API по умолчанию`}),`
`,c.jsx(t.h1,{id:`класс-apidefault`,children:`Класс ApiDefault`}),`
`,c.jsxs(t.p,{children:[`Класс для управления данными по умолчанию для API-запросов. Он позволяет устанавливать базовые параметры, которые должны быть включены в каждый запрос, поддерживая как стандартные объекты, так и `,c.jsx(t.code,{children:`FormData`}),`. Это полезно для централизованного определения общих полей, таких как токены, ID приложения или настройки локализации.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiDefault`}),` является `,c.jsx(t.strong,{children:`вспомогательным классом`}),`, предназначенным для управления значениями по умолчанию в запросах. В большинстве случаев рекомендуется определять их через параметр `,c.jsx(t.code,{children:`requestDefault`}),` в глобальной конфигурации `,c.jsx(t.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованные значения`}),` — Определите общие параметры один раз для всех вызовов API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка различных форматов`}),` — Бесшовно работает как с обычными объектами JavaScript, так и с `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальное слияние`}),` — Объединяет значения по умолчанию с данными конкретного запроса, отдавая приоритет данным запроса при совпадении ключей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — Поддерживает цепочку вызовов при установке параметров.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`request`,children:c.jsx(t.code,{children:`request`})}),`
`,c.jsxs(t.p,{children:[`Объединяет сохраненные данные по умолчанию с предоставленным объектом запроса или экземпляром `,c.jsx(t.code,{children:`FormData`}),`. Если входные данные являются объектом, метод возвращает новый объединенный объект. Если входные данные — `,c.jsx(t.code,{children:`FormData`}),`, недостающие ключи добавляются напрямую в экземпляр.`]}),`
`,c.jsxs(t.p,{children:[`При повторной отправке того же экземпляра `,c.jsx(t.code,{children:`FormData`}),` уже записанные поля сохраняют свои значения, включая параметры, добавленные при первой подготовке запроса.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: ApiFetch['request']`}),` — Исходные данные запроса (Object, FormData или String).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ApiFetch['request']`}),` — Трансформированные данные запроса.`]}),`
`,c.jsx(t.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Проверяет, были ли установлены какие-либо данные по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Record<string, unknown> | undefined`}),` — Возвращает текущий объект данных по умолчанию.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(request: ApiDefaultValue): this`}),` — Устанавливает данные по умолчанию для всех будущих запросов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h4,{id:`apidefaultvalue`,children:c.jsx(t.code,{children:`ApiDefaultValue`})}),`
`,c.jsx(t.p,{children:`Обычный объект, представляющий параметры по умолчанию.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key: string]: any`}),` — Пары ключе-значение, используемые по умолчанию.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};