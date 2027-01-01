import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiGoogle - Автоконфигурируемый Google Gemini AI`}),`
`,c.jsx(n.h1,{id:`класс-aigoogle`,children:`Класс AiGoogle`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`AiGoogle`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Высокоуровневая реализация интеграции с Google Gemini AI. Класс `,c.jsx(n.code,{children:`AiGoogle`}),` расширяет `,c.jsx(n.code,{children:`AiGoogleLite`}),` и автоматически инициализирует себя, используя API-ключ и идентификатор модели, указанные в файлах конфигурации проекта.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация без конфигурации`}),` — автоматически загружает учетные данные API и настройки модели из окружения проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`На базе Gemini`}),` — предоставляет доступ к современным генеративным моделям от Google.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Наследуемая надежность`}),` — включает все функции `,c.jsx(n.code,{children:`AiGoogleLite`}),`, такие как мультимодальная поддержка (текст + изображения) и накопление сложных промптов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Упрощенный процесс`}),` — идеально подходит для использования внутри движка документирования проекта, где не требуется ручная настройка.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`В отличие от `,c.jsx(n.code,{children:`AiGoogleLite`}),`, класс `,c.jsx(n.code,{children:`AiGoogle`}),` не требует параметров конструктора, так как он получает настройки из `,c.jsx(n.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiGoogle()

// При необходимости можно переключить модель
ai.setModel('gemini-1.5-pro')

// Генерация ответа
const response = await ai.generate('Создайте краткое описание проекта.')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`генерация`,children:`Генерация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — (Унаследовано) Объединяет накопленный контекст и выполняет запрос к ИИ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — (Унаследовано) Обновляет API-ключ и переинициализирует внутренний клиент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — (Унаследовано) Переключает активную модель.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`сбор-контекста`,children:`Сбор контекста`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — (Унаследовано) Добавляет постоянный текстовый префикс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — (Унаследовано) Добавляет текстовую часть к промпту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addImage(image: AiImageItem): this`}),` — (Унаследовано) Добавляет изображение (base64) к запросу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — (Унаследовано) Очищает постоянный префикс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — (Унаследовано) Очищает все накопленные части текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetImages(): this`}),` — (Унаследовано) Очищает все накопленные изображения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(n.p,{children:`Представляет изображение для мультимодальных запросов.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — MIME-тип изображения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — данные изображения в формате base64.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(n.p,{children:[`Массив элементов `,c.jsx(n.code,{children:`AiImageItem`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};