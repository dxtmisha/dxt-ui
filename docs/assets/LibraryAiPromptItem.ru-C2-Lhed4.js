import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiPromptItem - Элемент агрегатора промптов ИИ`}),`
`,c.jsx(t.h1,{id:`класс-libraryaipromptitem`,children:`Класс LibraryAiPromptItem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryAiPromptItem`}),` представляет собой отдельный блок контекста модуля или пакета в цепочке генерации ИИ-промптов. Он отвечает за поиск, чтение, кэширование и форматирование специфичных ресурсов модуля (таких как описания, инструкции, типы TypeScript и списки скриншотов интерфейса) в единую структурированную секцию.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск ресурсов контекста`}),` — автоматически проверяет наличие описаний, метаданных, типов и скриншотов в целевом подкаталоге модуля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Парсинг манифеста пакета`}),` — считывает и парсит `,c.jsx(t.code,{children:`package.json`}),` модуля для получения его официального названия.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Структурированная сборка данных`}),` — объединяет найденные файлы в один аккуратный блок markdown с указанием расположения, назначения, типов и визуальных ресурсов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизация путей`}),` — переводит относительные ссылки в текстовых инструкциях в абсолютные пути относительно корня проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Умное кэширование манифестов`}),` — сохраняет содержимое `,c.jsx(t.code,{children:`package.json`}),` внутри экземпляра во избежание избыточного чтения с диска.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LibraryAiPromptItem`}),` инициализируется массивом сегментов пути, указывающим на директорию целевого модуля.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string[]`}),` — Сегменты пути к каталогу модуля (например, `,c.jsx(t.code,{children:`['packages', 'scripts']`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPromptItem } from '@dxtmisha/scripts'

const item = new LibraryAiPromptItem(['packages', 'scripts'])
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`выполнение`,children:`Выполнение`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Основной управляющий метод: проверяет наличие каждого типа ресурсов (описание, информация, типы, скриншоты), объединяет существующие файлы и форматирует их в единый markdown-блок модуля.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const promptBlock = item.make()
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`методы-проверки-статуса`,children:`Методы проверки статуса`}),`
`,c.jsxs(t.p,{children:[`Все методы проверки возвращают значение `,c.jsx(t.code,{children:`boolean`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPrompt()`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если для модуля существует хотя бы один из ресурсов (описание, информация, типы или скриншоты).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDescription()`}),` — Проверяет существование файла `,c.jsx(t.code,{children:`description.txt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInfo()`}),` — Проверяет существование файла `,c.jsx(t.code,{children:`info.txt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTypes()`}),` — Проверяет существование файла `,c.jsx(t.code,{children:`ai-types.txt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isScreenshot()`}),` — Проверяет существование папки `,c.jsx(t.code,{children:`ai-screenshot`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDeveloper()`}),` — Проверяет существование файла `,c.jsx(t.code,{children:`ai-developer.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMcp()`}),` — Проверяет существование ресурсов MCP-сервера.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`публичные-и-защищенные-вспомогательные-методы`,children:`Публичные и защищенные вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProjectName(): string`}),` — Считывает имя проекта из локального файла `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDir(): string[]`}),` — Возвращает массив сегментов пути к директории модуля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMcp(): Record<string, any>[] | undefined`}),` — Считывает и возвращает конфигурацию ресурсов MCP-сервера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPath(dirFile: string): string[]`}),` — Возвращает полный массив сегментов пути для указанного файла в папке модуля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathString(): string`}),` — Возвращает сегменты пути модуля, объединенные через слэш.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFile(dirFile: string): string`}),` — Читает содержимое файла, адаптируя ссылки под абсолютную структуру папок проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string | undefined`}),` — Форматирует секцию описания модуля при её наличии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(): string | undefined`}),` — Форматирует секцию ключевой информации о модуле при её наличии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypes(): string | undefined`}),` — Копирует файл типов модуля в корневую папку `,c.jsx(t.code,{children:`ai-types`}),` под именем проекта и формирует ссылку на копию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesDirName(): string`}),` — Возвращает имя папки для скопированных типов по названию проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesPath(): string[]`}),` — Возвращает путь к скопированному файлу в корневой папке `,c.jsx(t.code,{children:`ai-types`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`copyTypes(targetPath: string[]): void`}),` — Выполняет копирование файла типов модуля в целевую директорию `,c.jsx(t.code,{children:`ai-types`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};