import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiAntigravityCliLite - Легковесный класс Google Antigravity AI CLI`}),`
`,c.jsx(t.h1,{id:`класс-aiantigravityclilite`,children:`Класс AiAntigravityCliLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiAntigravityCliLite`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Специализированная легковесная реализация класса `,c.jsx(t.code,{children:`AiAbstract`}),`, которая взаимодействует с Google Antigravity AI через интерфейс командной строки (`,c.jsx(t.code,{children:`agy`}),`).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Для работы этой реализации требуется установленная утилита `,c.jsx(t.code,{children:`agy`}),` CLI, доступная в переменной PATH вашей системы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Работа через CLI`}),` — выполняет запросы прямым запуском CLI `,c.jsx(t.code,{children:`agy`}),` с массивом аргументов через `,c.jsx(t.code,{children:`execFile`}),` (`,c.jsx(t.code,{children:`node:child_process`}),`) без использования системной оболочки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обработка длинных промптов`}),` — автоматически создает временные файлы для передачи объемного контекста в CLI через `,c.jsx(t.code,{children:`ApiTmp`}),`, обходя ограничения операционной системы на длину командной строки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чистое выполнение`}),` — управляет созданием временных файлов и гарантирует их удаление после каждого запроса или ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Режим YOLO`}),` — автоматически применяет флаг `,c.jsx(t.code,{children:`--yolo`}),` и директиву чистого вывода ответа без рассуждений.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируйте `,c.jsx(t.code,{children:`AiAntigravityCliLite`}),`, передав API-ключ и идентификатор модели через конструктор.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API-ключ (передается через переменные окружения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — идентификатор модели для Antigravity CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config?: Record<string, any>`}),` — дополнительные параметры конфигурации.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiAntigravityCliLite('ВАШ_API_КЛЮЧ', 'gemini-3.7-flash')

// Генерация ответа
const response = await ai.generate('Проанализируй архитектуру пакета.')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`генерация`,children:`Генерация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — Основной метод взаимодействия. Компилирует контекст во временные файлы, выполняет команду CLI `,c.jsx(t.code,{children:`agy`}),` и возвращает результат.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — Обновляет API-ключ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — Переключает идентификатор активной модели.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`сбор-контекста`,children:`Сбор контекста`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — Устанавливает постоянный текстовый префикс (системный промпт).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — Добавляет текстовую часть к накопительному контексту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — Очищает постоянный префикс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — Очищает все накопленные части текста.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ограничения`,children:`Ограничения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изображения`}),` — реализация CLI в настоящее время не поддерживает передачу изображений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Окружение`}),` — требует наличия утилиты `,c.jsx(t.code,{children:`agy`}),` в переменной PATH.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};