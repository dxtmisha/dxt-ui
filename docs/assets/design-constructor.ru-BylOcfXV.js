import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-constructor - Генерация конструкторов компонентов`}),`
`,c.jsx(n.h1,{id:`dxt-constructor`,children:`dxt-constructor`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-constructor`}),` обеспечивает автоматическую генерацию файлов ядра конструкторов компонентов, типов, конфигураций свойств и точек входа библиотеки в дизайн-системе. Под капотом она использует `,c.jsx(n.code,{children:`DesignConstructors`}),` и `,c.jsx(n.code,{children:`DesignConstructor`}),` для оркестрации массовой или целевой инициализации компонентов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Целевая или массовая генерация`}),`: Может инициализировать все компоненты внутри директории конструкторов или обрабатывать конкретный компонент, переданный в качестве аргумента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Объединение стилей`}),`: Автоматически генерирует и агрегирует экспорты SCSS компонентов в централизованном файле `,c.jsx(n.code,{children:`packages/library/style.scss`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полная генерация кода и типов`}),`: Автоматически создает файлы конфигурации свойств (`,c.jsx(n.code,{children:`properties.json`}),`), файлы типов (`,c.jsx(n.code,{children:`types.ts`}),`, `,c.jsx(n.code,{children:`basicTypes.ts`}),`), стили (`,c.jsx(n.code,{children:`style.scss`}),`), файлы кода (`,c.jsx(n.code,{children:`Constructors.ts`}),`, `,c.jsx(n.code,{children:`ConstructorsDesign.tsx`}),`) и индексный файл экспортов (`,c.jsx(n.code,{children:`index.ts`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(n.p,{children:`Процесс генерации конструкторов автоматизирует интеграцию компонентов:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Скрипт определяет имя целевого компонента, переданное через опцию `,c.jsx(n.code,{children:`--name`}),`, либо автоматически сканирует настроенную директорию системы для получения имен всех компонентов.`]}),`
`,c.jsxs(n.li,{children:[`Он очищает общий кэш свойств `,c.jsx(n.code,{children:`PropertiesCache`}),`, чтобы гарантировать использование актуальных конфигурационных состояний при генерации.`]}),`
`,c.jsxs(n.li,{children:[`Для каждого компонента вызывается генератор `,c.jsx(n.code,{children:`DesignConstructor`}),` для создания JSON свойств, типов свойств TypeScript, базовых типов, стилей, файлов кода и структуры индексного файла.`]}),`
`,c.jsxs(n.li,{children:[`Он перебирает все папки компонентов для сбора их индивидуальных стилей и объединяет их в единый набор правил `,c.jsx(n.code,{children:`@forward`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Он обновляет экспорты в `,c.jsx(n.code,{children:`package.json`}),`, чтобы предоставить доступ к точкам входа компонентов, и создает файлы сопоставления библиотеки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`настройка-и-запуск`,children:`Настройка и запуск`}),`
`,c.jsx(n.p,{children:`Для работы генератора не требуются сложные конфигурации. Инструмент спроектирован так, чтобы сканировать директории конструкторов и беспрепятственно интегрировать их в рабочую среду.`}),`
`,c.jsx(n.p,{children:`Чтобы сгенерировать все конструкторы компонентов в рабочем пространстве, выполните:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-constructor
`})}),`
`,c.jsxs(n.p,{children:[`Чтобы сгенерировать конкретный компонент (например, `,c.jsx(n.code,{children:`Button`}),`), передайте его имя через опцию `,c.jsx(n.code,{children:`--name`}),` (`,c.jsx(n.code,{children:`-n`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-constructor --name Button
`})}),`
`,c.jsxs(n.p,{children:[`Выполните `,c.jsx(n.code,{children:`npx dxt-constructor --help`}),`, чтобы вывести полный список доступных опций.`]}),`
`,c.jsx(n.h2,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsx(n.p,{children:`Когда конструктор компонента инициализируется или обновляется, инструмент создает следующие файлы в его директории:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties.json`}),`: Содержит необработанную конфигурацию свойств компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),`: Определяет структуры пропсов React/Vue на основе конфигураций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`types.ts`}),` & `,c.jsx(n.code,{children:`basicTypes.ts`}),`: Содержат стандартные типы TypeScript.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style.scss`}),`: Управляет базовыми стилями SCSS компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Constructors.ts`}),` & `,c.jsx(n.code,{children:`ConstructorsDesign.tsx`}),`: Содержат основной код поведения конструктора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),`: Экспортирует публичные интерфейсы и классы.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};