import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiPrompt - Консолидатор промптов ИИ`}),`
`,c.jsx(t.h1,{id:`класс-libraryaiprompt`,children:`Класс LibraryAiPrompt`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryAiPrompt`}),` представляет собой служебную утилиту для рекурсивного сканирования директорий проекта, сбора файлов спецификаций, описаний, типов TypeScript и скриншотов с последующим их объединением в единый структурированный файл контекстного промпта для больших языковых моделей (LLM).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая консолидация`}),` — собирает воедино глобальные правила разработки, Vue-стандарты и инструкции по модулям в один файл.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивный обход директорий`}),` — сканирует рабочие пространства и каталоги компонентов для поиска и обработки файлов контекста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строгое форматирование вывода`}),` — оформляет разделы с четкими разделителями и иерархией заголовков, разделяя логику, типы и архитектуру.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция высокоприоритетных правил`}),` — считывает переопределяющие инструкции самого высокого приоритета и встраивает их в конец файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Работа с файловой системой`}),` — использует класс `,c.jsx(t.code,{children:`PropertiesFile`}),` для безопасного считывания ресурсов и выгрузки готового промпта по пути назначения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LibraryAiPrompt`}),` может быть инициализирован с необязательным массивом дополнительных путей для сканирования.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirs: string[]`}),` — (Опционально) Дополнительные директории для обхода.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPrompt } from '@dxtmisha/scripts'

const consolidator = new LibraryAiPrompt(['custom/path/to/modules'])
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`выполнение`,children:`Выполнение`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Основной управляющий метод: запускает сканирование папок, собирает правила и промпты модулей, добавляет приоритетные инструкции и записывает объединенный файл.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`consolidator.make()
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`защищенный-api-сканирования`,children:`Защищенный API сканирования`}),`
`,c.jsx(t.h4,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsxs(t.p,{children:[`Рекурсивно обходит каталоги до определенного лимита глубины, игнорируя скрытые папки, и возвращает собранные экземпляры `,c.jsx(t.code,{children:`LibraryAiPromptItem`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirs: string[]`}),` — (По умолчанию: внутренний список `,c.jsx(t.code,{children:`dirs`}),`) Целевые директории для сканирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string[]`}),` — Текущие накопленные сегменты пути.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit: number`}),` — (По умолчанию: `,c.jsx(t.code,{children:`4`}),`) Лимит глубины для избежания бесконечного зацикливания при наличии ссылок.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`LibraryAiPromptItem[]`})]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`защищенные-вспомогательные-методы`,children:`Защищенные вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExclude(item: LibraryAiPromptItem): boolean`}),` — Проверяет, должна ли библиотека быть исключена на основе конфигурации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFileOnDirs(dirs: string[]): boolean`}),` — Проверяет, является ли хотя бы один элемент в каталоге файлом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInPackage(item: LibraryAiPromptItem): boolean`}),` — Проверяет, присутствует ли библиотека в корневом package.json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPackageNames(): Set<string>`}),` — Получает набор имен пакетов, определенных в корневом package.json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInstruction(): string | undefined`}),` — Считывает и форматирует высокоприоритетные инструкции при наличии файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getVuePrompt(): string`}),` — Загружает стандартные правила реализации Vue SFC-компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGlobalPrompt(): string`}),` — Загружает глобальные принципы чистого кода проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initGitIgnore(): void`}),` — Добавляет созданные скриптом файлы и директории, а также личный файл роли пользователя `,c.jsx(t.code,{children:`ai-role.md`}),`, в файл `,c.jsx(t.code,{children:`.gitignore`}),` проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write(prompts: string[]): this`}),` — Сохраняет сгенерированный массив строк в результирующий файл.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};