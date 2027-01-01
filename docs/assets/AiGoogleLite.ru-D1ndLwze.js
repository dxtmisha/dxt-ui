import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiGoogleLite - Интеграция с Google Gemini AI`}),`
`,c.jsx(t.h1,{id:`класс-aigooglelite`,children:`Класс AiGoogleLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiGoogleLite`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Конкретная реализация класса `,c.jsx(t.code,{children:`AiAbstract`}),` для работы с Google Gemini AI (через клиент `,c.jsx(t.code,{children:`GoogleGenAI`}),`). Этот класс предоставляет удобный способ взаимодействия с моделями Gemini, беря на себя аутентификацию, накопление контекста и генерацию контента.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с Google Gemini`}),` — прямое подключение к генеративным моделям ИИ от Google.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мультимодальная поддержка`}),` — поддержка текстовых и визуальных (изображений) входных данных для запросов генерации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Накопление контекста`}),` — наследует надежную механику построения сложных промптов, включая изображения и составные части текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Унифицированный процесс`}),` — предоставляет последовательный интерфейс для выбора модели и генерации, скрывая детали низкоуровневого клиента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируйте `,c.jsx(t.code,{children:`AiGoogleLite`}),`, указав ваш API-ключ и идентификатор целевой модели.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — ваш API-ключ Google AI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — идентификатор модели Gemini (например, `,c.jsx(t.code,{children:`'gemini-1.5-flash'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiGoogleLite('ВАШ_API_КЛЮЧ', 'gemini-1.5-flash')

// Установка опционального префикса (системного промпта)
ai.addPrompt('Вы — технический писатель.')

// Генерация ответа
const response = await ai.generate('Объясните возможности класса AiGoogleLite.')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`генерация`,children:`Генерация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — основная точка взаимодействия. Объединяет весь накопленный контекст (префикс, изображения, части текста) и выполняет запрос.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — обновляет API-ключ и переинициализирует внутренний клиент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — переключает активную модель для последующих запросов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`сбор-контекста`,children:`Сбор контекста`}),`
`,c.jsxs(t.p,{children:[`Эти методы позволяют накопить данные перед вызовом `,c.jsx(t.code,{children:`generate()`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — добавляет постоянный текстовый префикс (полезно для системных инструкций).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — добавляет текстовую часть к промпту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addImage(image: AiImageItem): this`}),` — добавляет изображение (base64) к запросу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — очищает постоянный префикс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — очищает все накопленные части текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetImages(): this`}),` — очищает все накопленные изображения.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): string[]`}),` — возвращает список накопленных частей текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImageList`}),` — возвращает список накопленных изображений.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(t.p,{children:`Представляет изображение для мультимодальных запросов.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — MIME-тип изображения (например, `,c.jsx(t.code,{children:`'image/png'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — данные изображения в формате base64.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(t.p,{children:[`Массив элементов `,c.jsx(t.code,{children:`AiImageItem`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};