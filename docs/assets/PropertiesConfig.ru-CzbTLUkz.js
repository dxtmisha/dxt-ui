import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/config/Classes/PropertiesConfig - Оркестратор глобальной конфигурации`}),`
`,c.jsx(n.h1,{id:`класс-propertiesconfig`,children:`Класс PropertiesConfig`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesConfig`}),` — это централизованная статическая утилита, отвечающая за управление рабочими параметрами дизайн-системы. Он управляет поиском и рекурсивным слиянием файлов конфигурации `,c.jsx(n.code,{children:`design.config.json`}),`, предоставляя единый API для доступа к соглашениям об именовании, ключам интеграции ИИ и правилам маршрутизации документации во всей библиотеке.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивное расширение`}),` — поддерживает механизм `,c.jsx(n.code,{children:`extends`}),`, позволяя конфигурациям наследовать и переопределять настройки из родительских директорий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое обнаружение`}),` — выполняет поиск вверх по дереву каталогов для нахождения ближайшей точки входа `,c.jsx(n.code,{children:`design.config.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованные настройки`}),` — обеспечивает унифицированный доступ к идентификаторам проекта, названиям дизайна и разделителям путей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с ИИ`}),` — управляет учетными данными и параметрами моделей для генерации документации и кода на базе ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Маршрутизация документации`}),` — настраивает целевые директории и пути Storybook для автоматизированной системы вики.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Являясь статическим классом, `,c.jsx(n.code,{children:`PropertiesConfig`}),` инициализируется автоматически при первом импорте. Вам не нужно вызывать конструктор.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesConfig } from '@dxtmisha/config'

// Доступ к глобальным настройкам
const designName = PropertiesConfig.getDesignName()
const separator = PropertiesConfig.getSeparator()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`общая-конфигурация`,children:`Общая конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProjectName(): string`}),` — получает корневой идентификатор проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesignName(): string`}),` — возвращает основной идентификатор дизайн-системы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesignAlternativeName(): string[] | undefined`}),` — возвращает альтернативные алиасы для дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPackagePrefix(): string | undefined`}),` — возвращает префикс npm-пакетов рабочего пространства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeparator(): string`}),` — возвращает символ-разделитель путей в токенах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeparatorBasicName(): string`}),` — возвращает базовое имя разделителя токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeparatorLimit(): number`}),` — возвращает максимальный лимит глубины разделителя токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWikiLanguage(): string`}),` — возвращает код целевого языка для документации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDistDir(): string`}),` — возвращает путь к директории сборки (dist).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFigmaToken(): string`}),` — возвращает токен доступа к Figma API.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация-типов-и-ии`,children:`Конфигурация типов и ИИ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesTemporaryDirectory(): string`}),` — возвращает путь к временной директории для компиляции деклараций типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesPaths(): string[] | undefined`}),` — возвращает список исходных путей для сканирования типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesMatch(): string | string[] | undefined`}),` — возвращает шаблоны соответствия файлов для сканирования типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesExclude(): string | string[] | undefined`}),` — возвращает шаблоны исключения файлов при сканировании типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesWithoutVue(): boolean | undefined`}),` — возвращает флаг отключения Vue-компиляции типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTypesWithoutVue(): boolean`}),` — проверяет, отключена ли обработка файлов Vue при генерации типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiResourcesDir(): string`}),` — возвращает путь к директории с промптами и правилами ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptScanDepth(): number`}),` — возвращает максимальную глубину сканирования директорий для промпта ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptExclude(): string[]`}),` — возвращает список названий библиотек, исключаемых из файла ai-prompt.md.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptInclude(): string[]`}),` — возвращает список названий библиотек для включения в файл ai-prompt.md.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptPackageOnly(): boolean | undefined`}),` — возвращает, следует ли включать в ai-prompt.md только пакеты, указанные в package.json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPromptPackageOnly(): boolean`}),` — проверяет, следует ли включать в ai-prompt.md только пакеты, указанные в package.json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiType(): AiType`}),` — возвращает настроенного ИИ-провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiModel(): string`}),` — возвращает название конкретной модели ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiKey(): string`}),` — возвращает API-ключ для сервиса ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiConfig(): Record<string, any>`}),` — возвращает объект конфигурации клиента ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiTypesConcurrency(): number`}),` — возвращает лимит параллельной обработки файлов типов через ИИ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ии-и-документация`,children:`ИИ и Документация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiType(): AiType`}),` — возвращает настроенного ИИ-провайдера (например, 'gemini').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiModel(): string`}),` — возвращает название конкретной модели ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiTypesConcurrency(): number`}),` — возвращает количество одновременно обрабатываемых файлов определений типов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`поток-разрешения-конфигурации`,children:`Поток разрешения конфигурации`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesConfig`}),` использует надежную стратегию для разрешения системных настроек:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск файла`}),`: При загрузке класс пытается найти `,c.jsx(n.code,{children:`design.config.json`}),`, поднимаясь вверх от текущей рабочей директории (до 32 уровней).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивное слияние`}),`: Если найденный файл содержит свойство `,c.jsx(n.code,{children:`extends`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Он рекурсивно загружает указанную родительскую конфигурацию.`}),`
`,c.jsx(n.li,{children:`Интеллектуально объединяет настройки, где локальные свойства переопределяют унаследованные.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статическая готовность`}),`: Итоговая объединенная конфигурация сохраняется в приватном статическом поле, делая все настройки немедленно доступными через публичные геттеры.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};