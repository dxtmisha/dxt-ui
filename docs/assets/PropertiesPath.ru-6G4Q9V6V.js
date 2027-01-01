import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesPath - Резолвер путей и окружения`}),`
`,c.jsx(n.h1,{id:`класс-propertiespath`,children:`Класс PropertiesPath`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesPath`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesPath`}),` — это основная утилита, отвечающая за преобразование абстрактных идентификаторов дизайна в конкретные физические пути файловой системы. Он управляет сопоставлением директорий как для глобальных токенов дизайна, так и для специфических переопределений компонентов, гарантируя согласованность обнаружения путей на разных платформах. Предоставляя кэшированные методы обхода, такие как `,c.jsx(n.code,{children:`to`}),` и `,c.jsx(n.code,{children:`toAll`}),`, он координирует последовательность загрузки данных для многотемных проектов, выступая в качестве основного источника информации об окружении для движка свойств.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сопоставление нескольких дизайнов`}),` — автоматически сопоставляет массив названий дизайнов с соответствующими директориями токенов и компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кроссплатформенное обнаружение корня`}),` — использует `,c.jsx(n.code,{children:`PropertiesFile`}),` для обеспечения абсолютности путей и их правильного разрешения в различных операционных системах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Внутренняя оптимизация (кэширование)`}),` — интегрирован с `,c.jsx(n.code,{children:`PropertiesCache`}),` для минимизации избыточных обращений к файловой системе во время сложных конвейеров трансформации токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение режима конструктора`}),` — идентифицирует и обрабатывает специальный дизайн `,c.jsx(n.code,{children:`_constructor`}),`, который служит общей базой для всех тем.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкий обход данных`}),` — предоставляет высокоуровневые обратные вызовы для обработки файлов дизайна без раскрытия деталей работы с файловой системой.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`PropertiesPath(designs)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`designs: string[]`}),` — список названий дизайнов, соответствующих именам папок в структуре проекта.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Определение дизайнов для управления
const activeDesigns = ['basic', 'constructor', 'premium']

// 2. Создание экземпляра резолвера путей
const pathResolver = new PropertiesPath(activeDesigns)

// 3. Получение путей для конкретного дизайна
const basicPaths = pathResolver.getPath('basic')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isConstructor(): boolean`}),` — проверяет, включает ли текущее окружение базовый дизайн конструктора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesigns(): string[]`}),` — возвращает список названий дизайнов, зарегистрированных в экземпляре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPath(name): PropertiesPathItem`}),` — извлекает специфические пути (глобальные и компоненты) для данного дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPaths(): PropertiesPathList`}),` — возвращает полный реестр сопоставлений дизайнов и путей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(name, design, callback): T`}),` — выполняет кэшированный обратный вызов трансформации для конкретного дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toAll(name, callback): T`}),` — координирует глобальную кэшированную трансформацию для всех зарегистрированных дизайнов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`поток-обнаружения-окружения-и-кэширования`,children:`Поток обнаружения окружения и кэширования`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesPath`}),` управляет сопоставлением между высокоуровневой логикой и физическим хранилищем:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Агрегация директорий`}),`: При создании экземпляра класс нормализует названия дизайнов в kebab-case и использует внутреннюю логику `,c.jsx(n.code,{children:`getDir`}),` для синтеза абсолютных путей к `,c.jsx(n.code,{children:`UI_DIRS_TOKENS`}),` и `,c.jsx(n.code,{children:`UI_DIRS_COMPONENTS`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция дизайна`}),`: Класс различает стандартные темы и `,c.jsx(n.code,{children:`_constructor`}),`. Если дизайн помечен как конструктор, стандартное обнаружение директорий обходится для обеспечения специализированной обработки базового слоя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэшированная трансформация`}),`: При вызове `,c.jsx(n.code,{children:`to()`}),` или `,c.jsx(n.code,{children:`toAll()`}),` класс не просто возвращает пути — он пытается получить ранее обработанные данные из `,c.jsx(n.code,{children:`PropertiesCache`}),`. Если данные в кэше отсутствуют, выполняется предоставленный callback с разрешенными путями, а новый результат прозрачно сохраняется.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез унифицированной иерархии`}),`: Через `,c.jsx(n.code,{children:`toAll()`}),` класс реализует паттерн «слияния вверх», когда токены из нескольких дизайнов (например, `,c.jsx(n.code,{children:`constructor`}),` + `,c.jsx(n.code,{children:`basic`}),` + `,c.jsx(n.code,{children:`local-theme`}),`) извлекаются последовательно и объединяются в единую иерархическую структуру с помощью `,c.jsx(n.code,{children:`replaceRecursive`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};