import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesPath - Резолвер путей и окружения`}),`
`,c.jsx(t.h1,{id:`класс-propertiespath`,children:`Класс PropertiesPath`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesPath`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesPath`}),` — это основная утилита, отвечающая за преобразование абстрактных идентификаторов дизайна в конкретные физические пути файловой системы. Он управляет сопоставлением директорий как для глобальных токенов дизайна, так и для специфических переопределений компонентов, гарантируя согласованность обнаружения путей на разных платформах. Предоставляя кэшированные методы обхода, такие как `,c.jsx(t.code,{children:`to`}),` и `,c.jsx(t.code,{children:`toAll`}),`, он координирует последовательность загрузки данных для многотемных проектов, выступая в качестве основного источника информации об окружении для движка свойств.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сопоставление нескольких дизайнов`}),` — автоматически сопоставляет массив названий дизайнов с соответствующими директориями токенов и компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кроссплатформенное обнаружение корня`}),` — использует `,c.jsx(t.code,{children:`PropertiesFile`}),` для обеспечения абсолютности путей и их правильного разрешения в различных операционных системах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Внутренняя оптимизация (кэширование)`}),` — интегрирован с `,c.jsx(t.code,{children:`PropertiesCache`}),` для минимизации избыточных обращений к файловой системе во время сложных конвейеров трансформации токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение режима конструктора`}),` — идентифицирует и обрабатывает специальный дизайн `,c.jsx(t.code,{children:`_constructor`}),`, который служит общей базой для всех тем.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкий обход данных`}),` — предоставляет высокоуровневые обратные вызовы для обработки файлов дизайна без раскрытия деталей работы с файловой системой.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`PropertiesPath(designs)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`designs: string[]`}),` — список названий дизайнов, соответствующих именам папок в структуре проекта.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Определение дизайнов для управления
const activeDesigns = ['basic', 'constructor', 'premium']

// 2. Создание экземпляра резолвера путей
const pathResolver = new PropertiesPath(activeDesigns)

// 3. Получение путей для конкретного дизайна
const basicPaths = pathResolver.getPath('basic')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isConstructor(): boolean`}),` — проверяет, включает ли текущее окружение базовый дизайн конструктора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesigns(): string[]`}),` — возвращает список названий дизайнов, зарегистрированных в экземпляре.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPath(name): PropertiesPathItem`}),` — извлекает специфические пути (глобальные и компоненты) для данного дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPaths(): PropertiesPathList`}),` — возвращает полный реестр сопоставлений дизайнов и путей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(name, design, callback): T`}),` — выполняет кэшированный обратный вызов трансформации для конкретного дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toAll(name, callback): T`}),` — координирует глобальную кэшированную трансформацию для всех зарегистрированных дизайнов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`поток-обнаружения-окружения-и-кэширования`,children:`Поток обнаружения окружения и кэширования`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesPath`}),` управляет сопоставлением между высокоуровневой логикой и физическим хранилищем:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Агрегация директорий`}),`: При создании экземпляра класс нормализует названия дизайнов в kebab-case и использует внутреннюю логику `,c.jsx(t.code,{children:`getDir`}),` для синтеза абсолютных путей к `,c.jsx(t.code,{children:`UI_DIRS_TOKENS`}),` и `,c.jsx(t.code,{children:`UI_DIRS_COMPONENTS`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция дизайна`}),`: Класс различает стандартные темы и `,c.jsx(t.code,{children:`_constructor`}),`. Если дизайн помечен как конструктор, стандартное обнаружение директорий обходится для обеспечения специализированной обработки базового слоя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэшированная трансформация`}),`: При вызове `,c.jsx(t.code,{children:`to()`}),` или `,c.jsx(t.code,{children:`toAll()`}),` класс не просто возвращает пути — он пытается получить ранее обработанные данные из `,c.jsx(t.code,{children:`PropertiesCache`}),`. Если данные в кэше отсутствуют, выполняется предоставленный callback с разрешенными путями, а новый результат прозрачно сохраняется.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез унифицированной иерархии`}),`: Через `,c.jsx(t.code,{children:`toAll()`}),` класс реализует паттерн «слияния вверх», когда токены из нескольких дизайнов (например, `,c.jsx(t.code,{children:`constructor`}),` + `,c.jsx(t.code,{children:`basic`}),` + `,c.jsx(t.code,{children:`local-theme`}),`) извлекаются последовательно и объединяются в единую иерархическую структуру с помощью `,c.jsx(t.code,{children:`replaceRecursive`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};