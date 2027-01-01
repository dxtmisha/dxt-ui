import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiAntigravityCliLite - Легковесный класс Google Antigravity AI CLI`}),`
`,c.jsx(n.h1,{id:`класс-aiantigravityclilite`,children:`Класс AiAntigravityCliLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`AiAntigravityCliLite`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Специализированная легковесная реализация класса `,c.jsx(n.code,{children:`AiAbstract`}),`, которая взаимодействует с Google Antigravity AI через интерфейс командной строки (`,c.jsx(n.code,{children:`agy`}),`).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Для работы этой реализации требуется установленная утилита `,c.jsx(n.code,{children:`agy`}),` CLI, доступная в переменной PATH вашей системы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Работа через CLI`}),` — выполняет запросы прямым запуском CLI `,c.jsx(n.code,{children:`agy`}),` с массивом аргументов через `,c.jsx(n.code,{children:`execFile`}),` (`,c.jsx(n.code,{children:`node:child_process`}),`) без использования системной оболочки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обработка длинных промптов`}),` — автоматически создает временные файлы для передачи объемного контекста в CLI через `,c.jsx(n.code,{children:`ApiTmp`}),`, обходя ограничения операционной системы на длину командной строки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чистое выполнение`}),` — управляет созданием временных файлов и гарантирует их удаление после каждого запроса или ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Режим YOLO`}),` — автоматически применяет флаг `,c.jsx(n.code,{children:`--yolo`}),` и директиву чистого вывода ответа без рассуждений.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте `,c.jsx(n.code,{children:`AiAntigravityCliLite`}),`, передав API-ключ и идентификатор модели через конструктор.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API-ключ (передается через переменные окружения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — идентификатор модели для Antigravity CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config?: Record<string, any>`}),` — дополнительные параметры конфигурации.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiAntigravityCliLite('ВАШ_API_КЛЮЧ', 'gemini-3.7-flash')

// Генерация ответа
const response = await ai.generate('Проанализируй архитектуру пакета.')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`генерация`,children:`Генерация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — Основной метод взаимодействия. Компилирует контекст во временные файлы, выполняет команду CLI `,c.jsx(n.code,{children:`agy`}),` и возвращает результат.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — Обновляет API-ключ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — Переключает идентификатор активной модели.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`сбор-контекста`,children:`Сбор контекста`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — Устанавливает постоянный текстовый префикс (системный промпт).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — Добавляет текстовую часть к накопительному контексту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — Очищает постоянный префикс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — Очищает все накопленные части текста.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ограничения`,children:`Ограничения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изображения`}),` — реализация CLI в настоящее время не поддерживает передачу изображений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Окружение`}),` — требует наличия утилиты `,c.jsx(n.code,{children:`agy`}),` в переменной PATH.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};