import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-constructor - Генерация конструкторов компонентов`}),`
`,c.jsx(t.h1,{id:`dxt-constructor`,children:`dxt-constructor`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-constructor`}),` обеспечивает автоматическую генерацию файлов ядра конструкторов компонентов, типов, конфигураций свойств и точек входа библиотеки в дизайн-системе. Под капотом она использует `,c.jsx(t.code,{children:`DesignConstructors`}),` и `,c.jsx(t.code,{children:`DesignConstructor`}),` для оркестрации массовой или целевой инициализации компонентов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Целевая или массовая генерация`}),`: Может инициализировать все компоненты внутри директории конструкторов или обрабатывать конкретный компонент, переданный в качестве аргумента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Объединение стилей`}),`: Автоматически генерирует и агрегирует экспорты SCSS компонентов в централизованном файле `,c.jsx(t.code,{children:`packages/library/style.scss`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полная генерация кода и типов`}),`: Автоматически создает файлы конфигурации свойств (`,c.jsx(t.code,{children:`properties.json`}),`), файлы типов (`,c.jsx(t.code,{children:`types.ts`}),`, `,c.jsx(t.code,{children:`basicTypes.ts`}),`), стили (`,c.jsx(t.code,{children:`style.scss`}),`), файлы кода (`,c.jsx(t.code,{children:`Constructors.ts`}),`, `,c.jsx(t.code,{children:`ConstructorsDesign.tsx`}),`) и индексный файл экспортов (`,c.jsx(t.code,{children:`index.ts`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(t.p,{children:`Процесс генерации конструкторов автоматизирует интеграцию компонентов:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Скрипт определяет имя целевого компонента, переданное через опцию `,c.jsx(t.code,{children:`--name`}),`, либо автоматически сканирует настроенную директорию системы для получения имен всех компонентов.`]}),`
`,c.jsxs(t.li,{children:[`Он очищает общий кэш свойств `,c.jsx(t.code,{children:`PropertiesCache`}),`, чтобы гарантировать использование актуальных конфигурационных состояний при генерации.`]}),`
`,c.jsxs(t.li,{children:[`Для каждого компонента вызывается генератор `,c.jsx(t.code,{children:`DesignConstructor`}),` для создания JSON свойств, типов свойств TypeScript, базовых типов, стилей, файлов кода и структуры индексного файла.`]}),`
`,c.jsxs(t.li,{children:[`Он перебирает все папки компонентов для сбора их индивидуальных стилей и объединяет их в единый набор правил `,c.jsx(t.code,{children:`@forward`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Он обновляет экспорты в `,c.jsx(t.code,{children:`package.json`}),`, чтобы предоставить доступ к точкам входа компонентов, и создает файлы сопоставления библиотеки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`настройка-и-запуск`,children:`Настройка и запуск`}),`
`,c.jsx(t.p,{children:`Для работы генератора не требуются сложные конфигурации. Инструмент спроектирован так, чтобы сканировать директории конструкторов и беспрепятственно интегрировать их в рабочую среду.`}),`
`,c.jsx(t.p,{children:`Чтобы сгенерировать все конструкторы компонентов в рабочем пространстве, выполните:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-constructor
`})}),`
`,c.jsxs(t.p,{children:[`Чтобы сгенерировать конкретный компонент (например, `,c.jsx(t.code,{children:`Button`}),`), передайте его имя через опцию `,c.jsx(t.code,{children:`--name`}),` (`,c.jsx(t.code,{children:`-n`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-constructor --name Button
`})}),`
`,c.jsxs(t.p,{children:[`Выполните `,c.jsx(t.code,{children:`npx dxt-constructor --help`}),`, чтобы вывести полный список доступных опций.`]}),`
`,c.jsx(t.h2,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsx(t.p,{children:`Когда конструктор компонента инициализируется или обновляется, инструмент создает следующие файлы в его директории:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties.json`}),`: Содержит необработанную конфигурацию свойств компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props.ts`}),`: Определяет структуры пропсов React/Vue на основе конфигураций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`types.ts`}),` & `,c.jsx(t.code,{children:`basicTypes.ts`}),`: Содержат стандартные типы TypeScript.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style.scss`}),`: Управляет базовыми стилями SCSS компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Constructors.ts`}),` & `,c.jsx(t.code,{children:`ConstructorsDesign.tsx`}),`: Содержат основной код поведения конструктора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),`: Экспортирует публичные интерфейсы и классы.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};