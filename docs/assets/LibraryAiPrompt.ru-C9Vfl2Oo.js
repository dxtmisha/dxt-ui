import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiPrompt - Консолидатор промптов ИИ`}),`
`,c.jsx(n.h1,{id:`класс-libraryaiprompt`,children:`Класс LibraryAiPrompt`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryAiPrompt`}),` представляет собой служебную утилиту для рекурсивного сканирования директорий проекта, сбора файлов спецификаций, описаний, типов TypeScript и скриншотов с последующим их объединением в единый структурированный файл контекстного промпта для больших языковых моделей (LLM).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая консолидация`}),` — собирает воедино глобальные правила разработки, Vue-стандарты и инструкции по модулям в один файл.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивный обход директорий`}),` — сканирует рабочие пространства и каталоги компонентов для поиска и обработки файлов контекста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгое форматирование вывода`}),` — оформляет разделы с четкими разделителями и иерархией заголовков, разделяя логику, типы и архитектуру.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция высокоприоритетных правил`}),` — считывает переопределяющие инструкции самого высокого приоритета и встраивает их в конец файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Работа с файловой системой`}),` — использует класс `,c.jsx(n.code,{children:`PropertiesFile`}),` для безопасного считывания ресурсов и выгрузки готового промпта по пути назначения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LibraryAiPrompt`}),` может быть инициализирован с необязательным массивом дополнительных путей для сканирования.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirs: string[]`}),` — (Опционально) Дополнительные директории для обхода.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPrompt } from '@dxtmisha/scripts'

const consolidator = new LibraryAiPrompt(['custom/path/to/modules'])
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`выполнение`,children:`Выполнение`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Основной управляющий метод: запускает сканирование папок, собирает правила и промпты модулей, добавляет приоритетные инструкции и записывает объединенный файл.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`consolidator.make()
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`защищенный-api-сканирования`,children:`Защищенный API сканирования`}),`
`,c.jsx(n.h4,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsxs(n.p,{children:[`Рекурсивно обходит каталоги до определенного лимита глубины, игнорируя скрытые папки, и возвращает собранные экземпляры `,c.jsx(n.code,{children:`LibraryAiPromptItem`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirs: string[]`}),` — (По умолчанию: внутренний список `,c.jsx(n.code,{children:`dirs`}),`) Целевые директории для сканирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string[]`}),` — Текущие накопленные сегменты пути.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit: number`}),` — (По умолчанию: `,c.jsx(n.code,{children:`4`}),`) Лимит глубины для избежания бесконечного зацикливания при наличии ссылок.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`LibraryAiPromptItem[]`})]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`защищенные-вспомогательные-методы`,children:`Защищенные вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExclude(item: LibraryAiPromptItem): boolean`}),` — Проверяет, должна ли библиотека быть исключена на основе конфигурации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFileOnDirs(dirs: string[]): boolean`}),` — Проверяет, является ли хотя бы один элемент в каталоге файлом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInPackage(item: LibraryAiPromptItem): boolean`}),` — Проверяет, присутствует ли библиотека в корневом package.json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPackageNames(): Set<string>`}),` — Получает набор имен пакетов, определенных в корневом package.json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInstruction(): string | undefined`}),` — Считывает и форматирует высокоприоритетные инструкции при наличии файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getVuePrompt(): string`}),` — Загружает стандартные правила реализации Vue SFC-компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGlobalPrompt(): string`}),` — Загружает глобальные принципы чистого кода проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initGitIgnore(): void`}),` — Добавляет созданные скриптом файлы и директории, а также личный файл роли пользователя `,c.jsx(n.code,{children:`ai-role.md`}),`, в файл `,c.jsx(n.code,{children:`.gitignore`}),` проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write(prompts: string[]): this`}),` — Сохраняет сгенерированный массив строк в результирующий файл.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};