import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/AiOpenAiLite - Легковесный класс OpenAI`}),`
`,c.jsx(n.h1,{id:`класс-aiopenailite`,children:`Класс AiOpenAiLite`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiOpenAiLite`}),` представляет собой легковесную реализацию `,c.jsx(n.code,{children:`AiAbstract`}),`, которая оборачивает OpenAI SDK. Он обеспечивает полную поддержку накопления контекста промптов, мультимодального преобразования изображений в формат base64 и стабильного выполнения запросов генерации (чат-комплишенов).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мультимодальная поддержка`}),` — преобразует накопленные изображения в структуру URL-адресов данных (`,c.jsx(n.code,{children:`data:mime;base64,data`}),`), необходимую для интерфейса блоков `,c.jsx(n.code,{children:`image_url`}),` OpenAI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Структурированная обработка контента`}),` — форматирует как текстовые инструкции, так и блоки изображений в единый список пользовательского контента перед отправкой запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартная интеграция SDK`}),` — напрямую вызывает эндпоинт `,c.jsx(n.code,{children:`chat.completions.create`}),` и безопасно обрабатывает полученный результат (choices).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiOpenAiLite`}),` требует ручной передачи учетных данных через конструктор.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API-ключ для сервиса OpenAI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — начальный идентификатор модели (например, 'gpt-4o').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiOpenAiLite } from '@dxtmisha/scripts'

const ai = new AiOpenAiLite(process.env.OPENAI_API_KEY, 'gpt-4o')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`внутренние-хуки-реализации`,children:`Внутренние хуки реализации`}),`
`,c.jsxs(n.p,{children:[`Эти защищенные методы реализуют обязательный интерфейс расширения `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Инициализирует экземпляр клиента `,c.jsx(n.code,{children:`OpenAI`}),` с использованием предоставленного ключа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Преобразует накопленные `,c.jsx(n.code,{children:`images`}),` в структурированный массив `,c.jsx(n.code,{children:`{ type: 'image_url', image_url: { url: ... } }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Преобразует накопленное дополнительное содержимое `,c.jsx(n.code,{children:`contents`}),` в структурированный массив `,c.jsx(n.code,{children:`{ type: 'text', text: content }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Выполняет вызов API `,c.jsx(n.code,{children:`chat.completions.create`}),` и безопасно извлекает текстовое содержимое из первого элемента choices.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};