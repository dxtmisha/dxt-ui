import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiOpenAiLite - Легковесный класс OpenAI`}),`
`,c.jsx(t.h1,{id:`класс-aiopenailite`,children:`Класс AiOpenAiLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiOpenAiLite`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiOpenAiLite`}),` представляет собой легковесную реализацию `,c.jsx(t.code,{children:`AiAbstract`}),`, которая оборачивает OpenAI SDK. Он обеспечивает полную поддержку накопления контекста промптов, мультимодального преобразования изображений в формат base64 и стабильного выполнения запросов генерации (чат-комплишенов).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мультимодальная поддержка`}),` — преобразует накопленные изображения в структуру URL-адресов данных (`,c.jsx(t.code,{children:`data:mime;base64,data`}),`), необходимую для интерфейса блоков `,c.jsx(t.code,{children:`image_url`}),` OpenAI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Структурированная обработка контента`}),` — форматирует как текстовые инструкции, так и блоки изображений в единый список пользовательского контента перед отправкой запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартная интеграция SDK`}),` — напрямую вызывает эндпоинт `,c.jsx(t.code,{children:`chat.completions.create`}),` и безопасно обрабатывает полученный результат (choices).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiOpenAiLite`}),` требует ручной передачи учетных данных через конструктор.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API-ключ для сервиса OpenAI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — начальный идентификатор модели (например, 'gpt-4o').`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiOpenAiLite(process.env.OPENAI_API_KEY, 'gpt-4o')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`внутренние-хуки-реализации`,children:`Внутренние хуки реализации`}),`
`,c.jsxs(t.p,{children:[`Эти защищенные методы реализуют обязательный интерфейс расширения `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Инициализирует экземпляр клиента `,c.jsx(t.code,{children:`OpenAI`}),` с использованием предоставленного ключа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Преобразует накопленные `,c.jsx(t.code,{children:`images`}),` в структурированный массив `,c.jsx(t.code,{children:`{ type: 'image_url', image_url: { url: ... } }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Преобразует накопленное дополнительное содержимое `,c.jsx(t.code,{children:`contents`}),` в структурированный массив `,c.jsx(t.code,{children:`{ type: 'text', text: content }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Выполняет вызов API `,c.jsx(t.code,{children:`chat.completions.create`}),` и безопасно извлекает текстовое содержимое из первого элемента choices.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};