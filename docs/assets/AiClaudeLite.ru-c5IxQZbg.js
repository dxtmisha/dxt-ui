import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiClaudeLite - Легковесный класс Claude AI`}),`
`,c.jsx(n.h1,{id:`класс-aiclaudelite`,children:`Класс AiClaudeLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`AiClaudeLite`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiClaudeLite`}),` представляет собой легковесную реализацию `,c.jsx(n.code,{children:`AiAbstract`}),`, которая оборачивает Anthropic SDK. Он обеспечивает поддержку накопления контекста промптов, мультимодального ввода (изображений) и надежной генерации текста с использованием моделей Claude.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мультимодальная поддержка`}),` — преобразует накопленные изображения в ожидаемый Anthropic формат base64 для блоков контента типа `,c.jsx(n.code,{children:`image`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Структурированная обработка контента`}),` — форматирует как простой текст, так и изображения base64 в структурированное содержимое сообщения перед отправкой запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Извлечение текста`}),` — анализирует массив блоков контента из ответа Anthropic и объединяет текстовые блоки для возврата чистой строки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiClaudeLite`}),` требует ручной передачи учетных данных через конструктор.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API-ключ для сервиса Anthropic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — начальный идентификатор модели (например, 'claude-3-5-sonnet-20241022').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiClaudeLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`внутренние-хуки-реализации`,children:`Внутренние хуки реализации`}),`
`,c.jsxs(n.p,{children:[`Эти защищенные методы реализуют обязательный интерфейс расширения `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Инициализирует экземпляр клиента `,c.jsx(n.code,{children:`Anthropic`}),` с использованием предоставленного ключа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Преобразует накопленные `,c.jsx(n.code,{children:`images`}),` в структурированный массив `,c.jsx(n.code,{children:`{ type: 'image', source: { ... } }`}),` для Claude.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Преобразует накопленное дополнительное содержимое `,c.jsx(n.code,{children:`contents`}),` в структурированный массив `,c.jsx(n.code,{children:`{ type: 'text', text: content }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Выполняет вызов API `,c.jsx(n.code,{children:`messages.create`}),`, передавая все отформатированные блоки, и парсит текстовый ответ.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};