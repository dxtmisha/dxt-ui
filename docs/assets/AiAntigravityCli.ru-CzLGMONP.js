import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiAntigravityCli - Автоконфигурируемый Google Antigravity AI через CLI`}),`
`,c.jsx(t.h1,{id:`класс-aiantigravitycli`,children:`Класс AiAntigravityCli`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiAntigravityCli`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Высокоуровневая реализация для взаимодействия с Google Antigravity AI через интерфейс командной строки (`,c.jsx(t.code,{children:`agy`}),`). Класс `,c.jsx(t.code,{children:`AiAntigravityCli`}),` расширяет `,c.jsx(t.code,{children:`AiAntigravityCliLite`}),` и упрощает работу, автоматически загружая API-ключ и идентификатор модели из настроек конфигурации проекта (`,c.jsx(t.code,{children:`getConfigAi()`}),`).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Для работы этой реализации требуется установленная утилита `,c.jsx(t.code,{children:`agy`}),` CLI, доступная в переменной PATH вашей системы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая настройка`}),` — не требует ручной инициализации ключей или моделей; параметры считываются из окружения проекта (`,c.jsx(t.code,{children:`design.config.json`}),` / `,c.jsx(t.code,{children:`design.config.local.json`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Выполнение через CLI`}),` — использует прямой вызов `,c.jsx(t.code,{children:`agy`}),` без системной оболочки для надежного выполнения запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление временными файлами`}),` — автоматически обрабатывает создание и удаление временных файлов промптов (`,c.jsx(t.code,{children:`ApiTmp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строгий вывод ответов`}),` — использует флаг `,c.jsx(t.code,{children:`--yolo`}),` и специализированные инструкции, чтобы ассистент возвращал чистый результат без лишних вступлений.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiAntigravityCli`}),` готов к использованию без каких-либо аргументов конструктора.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiAntigravityCli()

// Генерация ответа с использованием настроек проекта
const response = await ai.generate('Сгенерируй TypeScript интерфейс для компонента.')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`генерация`,children:`Генерация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — (Унаследовано) Анализирует ввод, управляет временными файлами и выполняет команду `,c.jsx(t.code,{children:`agy`}),` CLI для получения ответа.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — (Унаследовано) Позволяет вручную переопределить API-ключ при необходимости.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — (Унаследовано) Переключает идентификатор активной модели.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`сбор-контекста`,children:`Сбор контекста`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — (Унаследовано) Устанавливает постоянный текстовый префикс (системные инструкции).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — (Унаследовано) Добавляет текстовую часть к совокупному запросу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — (Унаследовано) Очищает постоянный префикс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — (Унаследовано) Очищает все накопленные части текста.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ограничения`,children:`Ограничения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мультимодальность`}),` — как и базовый CLI-класс, эта реализация в настоящее время не поддерживает ввод изображений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Системные зависимости`}),` — требуется наличие инструмента `,c.jsx(t.code,{children:`agy`}),` CLI в переменной PATH.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};