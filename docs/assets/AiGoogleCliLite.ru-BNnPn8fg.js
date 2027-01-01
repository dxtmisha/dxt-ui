import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiGoogleCliLite - Google Gemini AI через CLI`}),`
`,c.jsx(n.h1,{id:`класс-aigoogleclilite`,children:`Класс AiGoogleCliLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`AiGoogleCliLite`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Специализированная реализация класса `,c.jsx(n.code,{children:`AiAbstract`}),`, которая взаимодействует с ИИ Google Gemini через интерфейс командной строки (CLI) системы. Этот подход полезен в средах, где прямое использование SDK нежелательно или где используются существующие инструменты CLI.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Для работы этой реализации требуется установленная утилита `,c.jsx(n.code,{children:`gemini`}),` CLI, доступная в переменной PATH вашей системы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Работа через CLI`}),` — выполняет запросы прямым запуском CLI `,c.jsx(n.code,{children:`gemini`}),` с массивом аргументов через `,c.jsx(n.code,{children:`execFile`}),`, без системной оболочки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обработка длинных промптов`}),` — автоматически создает временные файлы для передачи объемного содержимого промптов в CLI, обходя ограничения на длину командной строки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чистое выполнение`}),` — управляет собственным временным хранилищем (`,c.jsx(n.code,{children:`./ai-tmp`}),`) и выполняет очистку после каждого запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Режим YOLO`}),` — выполняет команды со строгими флагами вывода, чтобы результаты были лаконичными и не содержали лишних рассуждений ИИ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте `,c.jsx(n.code,{children:`AiGoogleCliLite`}),`, указав ваш API-ключ и нужную модель.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — ваш API-ключ Google AI (передается в CLI через переменные окружения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — идентификатор модели для Gemini CLI.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiGoogleCliLite('ВАШ_API_КЛЮЧ', 'gemini-1.5-flash')

// Генерация ответа
const response = await ai.generate('Проверь этот фрагмент кода.')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`генерация`,children:`Генерация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — основной метод взаимодействия. Компилирует контекст во временные файлы, выполняет команду CLI и возвращает очищенный результат.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — обновляет API-ключ для последующих вызовов CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — переключает идентификатор активной модели.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`сбор-контекста`,children:`Сбор контекста`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — устанавливает постоянный текстовый префикс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — добавляет текстовую часть к накопительному промпту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — очищает постоянный префикс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — очищает все накопленные части текста.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ограничения`,children:`Ограничения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изображения`}),` — в настоящее время реализация CLI не поддерживает передачу изображений (вызов `,c.jsx(n.code,{children:`addImage`}),` не повлияет на генерацию).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Окружение`}),` — зависит от доступности функции `,c.jsx(n.code,{children:`execFile`}),` и файловой системы для хранения временных данных.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};