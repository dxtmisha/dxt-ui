import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/config/Classes/PropertiesConfig - Оркестратор глобальной конфигурации`}),`
`,c.jsx(t.h1,{id:`класс-propertiesconfig`,children:`Класс PropertiesConfig`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesConfig`}),` — это централизованная статическая утилита, отвечающая за управление рабочими параметрами дизайн-системы. Он управляет поиском и рекурсивным слиянием файлов конфигурации `,c.jsx(t.code,{children:`design.config.json`}),`, предоставляя единый API для доступа к соглашениям об именовании, ключам интеграции ИИ и правилам маршрутизации документации во всей библиотеке.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивное расширение`}),` — поддерживает механизм `,c.jsx(t.code,{children:`extends`}),`, позволяя конфигурациям наследовать и переопределять настройки из родительских директорий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое обнаружение`}),` — выполняет поиск вверх по дереву каталогов для нахождения ближайшей точки входа `,c.jsx(t.code,{children:`design.config.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованные настройки`}),` — обеспечивает унифицированный доступ к идентификаторам проекта, названиям дизайна и разделителям путей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с ИИ`}),` — управляет учетными данными и параметрами моделей для генерации документации и кода на базе ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Маршрутизация документации`}),` — настраивает целевые директории и пути Storybook для автоматизированной системы вики.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Являясь статическим классом, `,c.jsx(t.code,{children:`PropertiesConfig`}),` инициализируется автоматически при первом импорте. Вам не нужно вызывать конструктор.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PropertiesConfig } from '@dxtmisha/config'

// Доступ к глобальным настройкам
const designName = PropertiesConfig.getDesignName()
const separator = PropertiesConfig.getSeparator()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`общая-конфигурация`,children:`Общая конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProjectName(): string`}),` — получает корневой идентификатор проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesignName(): string`}),` — возвращает основной идентификатор дизайн-системы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesignAlternativeName(): string[] | undefined`}),` — возвращает альтернативные алиасы для дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPackagePrefix(): string | undefined`}),` — возвращает префикс npm-пакетов рабочего пространства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeparator(): string`}),` — возвращает символ-разделитель путей в токенах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeparatorBasicName(): string`}),` — возвращает базовое имя разделителя токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSeparatorLimit(): number`}),` — возвращает максимальный лимит глубины разделителя токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWikiLanguage(): string`}),` — возвращает код целевого языка для документации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDistDir(): string`}),` — возвращает путь к директории сборки (dist).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFigmaToken(): string`}),` — возвращает токен доступа к Figma API.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация-типов-и-ии`,children:`Конфигурация типов и ИИ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesTemporaryDirectory(): string`}),` — возвращает путь к временной директории для компиляции деклараций типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesPaths(): string[] | undefined`}),` — возвращает список исходных путей для сканирования типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesMatch(): string | string[] | undefined`}),` — возвращает шаблоны соответствия файлов для сканирования типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesExclude(): string | string[] | undefined`}),` — возвращает шаблоны исключения файлов при сканировании типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesWithoutVue(): boolean | undefined`}),` — возвращает флаг отключения Vue-компиляции типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTypesWithoutVue(): boolean`}),` — проверяет, отключена ли обработка файлов Vue при генерации типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiResourcesDir(): string`}),` — возвращает путь к директории с промптами и правилами ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPromptScanDepth(): number`}),` — возвращает максимальную глубину сканирования директорий для промпта ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPromptExclude(): string[]`}),` — возвращает список названий библиотек, исключаемых из файла ai-prompt.md.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPromptInclude(): string[]`}),` — возвращает список названий библиотек для включения в файл ai-prompt.md.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPromptPackageOnly(): boolean | undefined`}),` — возвращает, следует ли включать в ai-prompt.md только пакеты, указанные в package.json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPromptPackageOnly(): boolean`}),` — проверяет, следует ли включать в ai-prompt.md только пакеты, указанные в package.json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiType(): AiType`}),` — возвращает настроенного ИИ-провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiModel(): string`}),` — возвращает название конкретной модели ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiKey(): string`}),` — возвращает API-ключ для сервиса ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiConfig(): Record<string, any>`}),` — возвращает объект конфигурации клиента ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiTypesConcurrency(): number`}),` — возвращает лимит параллельной обработки файлов типов через ИИ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ии-и-документация`,children:`ИИ и Документация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiType(): AiType`}),` — возвращает настроенного ИИ-провайдера (например, 'gemini').`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiModel(): string`}),` — возвращает название конкретной модели ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAiTypesConcurrency(): number`}),` — возвращает количество одновременно обрабатываемых файлов определений типов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`поток-разрешения-конфигурации`,children:`Поток разрешения конфигурации`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesConfig`}),` использует надежную стратегию для разрешения системных настроек:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск файла`}),`: При загрузке класс пытается найти `,c.jsx(t.code,{children:`design.config.json`}),`, поднимаясь вверх от текущей рабочей директории (до 32 уровней).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивное слияние`}),`: Если найденный файл содержит свойство `,c.jsx(t.code,{children:`extends`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Он рекурсивно загружает указанную родительскую конфигурацию.`}),`
`,c.jsx(t.li,{children:`Интеллектуально объединяет настройки, где локальные свойства переопределяют унаследованные.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статическая готовность`}),`: Итоговая объединенная конфигурация сохраняется в приватном статическом поле, делая все настройки немедленно доступными через публичные геттеры.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};