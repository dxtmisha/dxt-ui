import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiPromptItem - Элемент агрегатора промптов ИИ`}),`
`,c.jsx(n.h1,{id:`класс-libraryaipromptitem`,children:`Класс LibraryAiPromptItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryAiPromptItem`}),` представляет собой отдельный блок контекста модуля или пакета в цепочке генерации ИИ-промптов. Он отвечает за поиск, чтение, кэширование и форматирование специфичных ресурсов модуля (таких как описания, инструкции, типы TypeScript и списки скриншотов интерфейса) в единую структурированную секцию.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск ресурсов контекста`}),` — автоматически проверяет наличие описаний, метаданных, типов и скриншотов в целевом подкаталоге модуля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Парсинг манифеста пакета`}),` — считывает и парсит `,c.jsx(n.code,{children:`package.json`}),` модуля для получения его официального названия.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Структурированная сборка данных`}),` — объединяет найденные файлы в один аккуратный блок markdown с указанием расположения, назначения, типов и визуальных ресурсов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизация путей`}),` — переводит относительные ссылки в текстовых инструкциях в абсолютные пути относительно корня проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Умное кэширование манифестов`}),` — сохраняет содержимое `,c.jsx(n.code,{children:`package.json`}),` внутри экземпляра во избежание избыточного чтения с диска.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LibraryAiPromptItem`}),` инициализируется массивом сегментов пути, указывающим на директорию целевого модуля.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — Сегменты пути к каталогу модуля (например, `,c.jsx(n.code,{children:`['packages', 'scripts']`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPromptItem } from '@dxtmisha/scripts'

const item = new LibraryAiPromptItem(['packages', 'scripts'])
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`выполнение`,children:`Выполнение`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Основной управляющий метод: проверяет наличие каждого типа ресурсов (описание, информация, типы, скриншоты), объединяет существующие файлы и форматирует их в единый markdown-блок модуля.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const promptBlock = item.make()
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`методы-проверки-статуса`,children:`Методы проверки статуса`}),`
`,c.jsxs(n.p,{children:[`Все методы проверки возвращают значение `,c.jsx(n.code,{children:`boolean`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPrompt()`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если для модуля существует хотя бы один из ресурсов (описание, информация, типы или скриншоты).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDescription()`}),` — Проверяет существование файла `,c.jsx(n.code,{children:`description.txt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInfo()`}),` — Проверяет существование файла `,c.jsx(n.code,{children:`info.txt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTypes()`}),` — Проверяет существование файла `,c.jsx(n.code,{children:`ai-types.txt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isScreenshot()`}),` — Проверяет существование папки `,c.jsx(n.code,{children:`ai-screenshot`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDeveloper()`}),` — Проверяет существование файла `,c.jsx(n.code,{children:`ai-developer.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMcp()`}),` — Проверяет существование ресурсов MCP-сервера.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`публичные-и-защищенные-вспомогательные-методы`,children:`Публичные и защищенные вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProjectName(): string`}),` — Считывает имя проекта из локального файла `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDir(): string[]`}),` — Возвращает массив сегментов пути к директории модуля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMcp(): Record<string, any>[] | undefined`}),` — Считывает и возвращает конфигурацию ресурсов MCP-сервера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPath(dirFile: string): string[]`}),` — Возвращает полный массив сегментов пути для указанного файла в папке модуля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathString(): string`}),` — Возвращает сегменты пути модуля, объединенные через слэш.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPackageJson(): Record<string, any>`}),` — Считывает и кэширует манифест `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFile(dirFile: string): string`}),` — Читает содержимое файла, адаптируя ссылки под абсолютную структуру папок проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string | undefined`}),` — Форматирует секцию описания модуля при её наличии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(): string | undefined`}),` — Форматирует секцию ключевой информации о модуле при её наличии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypes(): string | undefined`}),` — Копирует файл типов модуля в корневую папку `,c.jsx(n.code,{children:`ai-types`}),` под именем проекта и формирует ссылку на копию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesFileName(): string`}),` — Возвращает имя файла копии типов на основе названия проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesPath(): string[]`}),` — Возвращает путь к скопированному файлу в корневой папке `,c.jsx(n.code,{children:`ai-types`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`copyTypes(targetPath: string[]): void`}),` — Выполняет копирование файла типов модуля в целевую директорию `,c.jsx(n.code,{children:`ai-types`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScreenshot(): string | undefined`}),` — Форматирует блок визуальных материалов и скриншотов при их наличии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScreenshotList(): string[] | undefined`}),` — Возвращает список файлов из директории `,c.jsx(n.code,{children:`ai-screenshot`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};