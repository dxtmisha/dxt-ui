import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiAntigravityCli - Автоконфигурируемый Google Antigravity AI через CLI`}),`
`,c.jsx(n.h1,{id:`класс-aiantigravitycli`,children:`Класс AiAntigravityCli`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`AiAntigravityCli`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Высокоуровневая реализация для взаимодействия с Google Antigravity AI через интерфейс командной строки (`,c.jsx(n.code,{children:`agy`}),`). Класс `,c.jsx(n.code,{children:`AiAntigravityCli`}),` расширяет `,c.jsx(n.code,{children:`AiAntigravityCliLite`}),` и упрощает работу, автоматически загружая API-ключ и идентификатор модели из настроек конфигурации проекта (`,c.jsx(n.code,{children:`getConfigAi()`}),`).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Для работы этой реализации требуется установленная утилита `,c.jsx(n.code,{children:`agy`}),` CLI, доступная в переменной PATH вашей системы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая настройка`}),` — не требует ручной инициализации ключей или моделей; параметры считываются из окружения проекта (`,c.jsx(n.code,{children:`design.config.json`}),` / `,c.jsx(n.code,{children:`design.config.local.json`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Выполнение через CLI`}),` — использует прямой вызов `,c.jsx(n.code,{children:`agy`}),` без системной оболочки для надежного выполнения запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление временными файлами`}),` — автоматически обрабатывает создание и удаление временных файлов промптов (`,c.jsx(n.code,{children:`ApiTmp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгий вывод ответов`}),` — использует флаг `,c.jsx(n.code,{children:`--yolo`}),` и специализированные инструкции, чтобы ассистент возвращал чистый результат без лишних вступлений.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiAntigravityCli`}),` готов к использованию без каких-либо аргументов конструктора.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiAntigravityCli()

// Генерация ответа с использованием настроек проекта
const response = await ai.generate('Сгенерируй TypeScript интерфейс для компонента.')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`генерация`,children:`Генерация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — (Унаследовано) Анализирует ввод, управляет временными файлами и выполняет команду `,c.jsx(n.code,{children:`agy`}),` CLI для получения ответа.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — (Унаследовано) Позволяет вручную переопределить API-ключ при необходимости.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — (Унаследовано) Переключает идентификатор активной модели.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`сбор-контекста`,children:`Сбор контекста`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — (Унаследовано) Устанавливает постоянный текстовый префикс (системные инструкции).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — (Унаследовано) Добавляет текстовую часть к совокупному запросу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — (Унаследовано) Очищает постоянный префикс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — (Унаследовано) Очищает все накопленные части текста.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ограничения`,children:`Ограничения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мультимодальность`}),` — как и базовый CLI-класс, эта реализация в настоящее время не поддерживает ввод изображений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Системные зависимости`}),` — требуется наличие инструмента `,c.jsx(n.code,{children:`agy`}),` CLI в переменной PATH.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};