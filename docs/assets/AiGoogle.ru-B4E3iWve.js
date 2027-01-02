import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiGoogle - Автоконфигурируемый Google Gemini AI`}),`
`,c.jsx(t.h1,{id:`класс-aigoogle`,children:`Класс AiGoogle`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiGoogle`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Высокоуровневая реализация интеграции с Google Gemini AI. Класс `,c.jsx(t.code,{children:`AiGoogle`}),` расширяет `,c.jsx(t.code,{children:`AiGoogleLite`}),` и автоматически инициализирует себя, используя API-ключ и идентификатор модели, указанные в файлах конфигурации проекта.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация без конфигурации`}),` — автоматически загружает учетные данные API и настройки модели из окружения проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`На базе Gemini`}),` — предоставляет доступ к современным генеративным моделям от Google.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Наследуемая надежность`}),` — включает все функции `,c.jsx(t.code,{children:`AiGoogleLite`}),`, такие как мультимодальная поддержка (текст + изображения) и накопление сложных промптов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Упрощенный процесс`}),` — идеально подходит для использования внутри движка документирования проекта, где не требуется ручная настройка.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`В отличие от `,c.jsx(t.code,{children:`AiGoogleLite`}),`, класс `,c.jsx(t.code,{children:`AiGoogle`}),` не требует параметров конструктора, так как он получает настройки из `,c.jsx(t.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiGoogle()

// При необходимости можно переключить модель
ai.setModel('gemini-1.5-pro')

// Генерация ответа
const response = await ai.generate('Создайте краткое описание проекта.')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`генерация`,children:`Генерация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — (Унаследовано) Объединяет накопленный контекст и выполняет запрос к ИИ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — (Унаследовано) Обновляет API-ключ и переинициализирует внутренний клиент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — (Унаследовано) Переключает активную модель.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`сбор-контекста`,children:`Сбор контекста`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — (Унаследовано) Добавляет постоянный текстовый префикс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — (Унаследовано) Добавляет текстовую часть к промпту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addImage(image: AiImageItem): this`}),` — (Унаследовано) Добавляет изображение (base64) к запросу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — (Унаследовано) Очищает постоянный префикс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — (Унаследовано) Очищает все накопленные части текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetImages(): this`}),` — (Унаследовано) Очищает все накопленные изображения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(t.p,{children:`Представляет изображение для мультимодальных запросов.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — MIME-тип изображения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — данные изображения в формате base64.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(t.p,{children:[`Массив элементов `,c.jsx(t.code,{children:`AiImageItem`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};