import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiClaudeLite - Легковесный класс Claude AI`}),`
`,c.jsx(t.h1,{id:`класс-aiclaudelite`,children:`Класс AiClaudeLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiClaudeLite`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiClaudeLite`}),` представляет собой легковесную реализацию `,c.jsx(t.code,{children:`AiAbstract`}),`, которая оборачивает Anthropic SDK. Он обеспечивает поддержку накопления контекста промптов, мультимодального ввода (изображений) и надежной генерации текста с использованием моделей Claude.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мультимодальная поддержка`}),` — преобразует накопленные изображения в ожидаемый Anthropic формат base64 для блоков контента типа `,c.jsx(t.code,{children:`image`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Структурированная обработка контента`}),` — форматирует как простой текст, так и изображения base64 в структурированное содержимое сообщения перед отправкой запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Извлечение текста`}),` — анализирует массив блоков контента из ответа Anthropic и объединяет текстовые блоки для возврата чистой строки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiClaudeLite`}),` требует ручной передачи учетных данных через конструктор.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API-ключ для сервиса Anthropic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — начальный идентификатор модели (например, 'claude-3-5-sonnet-20241022').`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiClaudeLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`внутренние-хуки-реализации`,children:`Внутренние хуки реализации`}),`
`,c.jsxs(t.p,{children:[`Эти защищенные методы реализуют обязательный интерфейс расширения `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Инициализирует экземпляр клиента `,c.jsx(t.code,{children:`Anthropic`}),` с использованием предоставленного ключа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Преобразует накопленные `,c.jsx(t.code,{children:`images`}),` в структурированный массив `,c.jsx(t.code,{children:`{ type: 'image', source: { ... } }`}),` для Claude.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Преобразует накопленное дополнительное содержимое `,c.jsx(t.code,{children:`contents`}),` в структурированный массив `,c.jsx(t.code,{children:`{ type: 'text', text: content }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Выполняет вызов API `,c.jsx(t.code,{children:`messages.create`}),`, передавая все отформатированные блоки, и парсит текстовый ответ.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};