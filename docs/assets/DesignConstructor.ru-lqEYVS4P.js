import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignConstructor - Генератор конструктора дизайна`}),`
`,c.jsx(t.h1,{id:`класс-designconstructor`,children:`Класс DesignConstructor`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignConstructor`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignConstructor`}),` — это специализированная реализация `,c.jsx(t.code,{children:`DesignCommand`}),`, ориентированная на генерацию внутренней логики и «конструкторов» компонентов. Он автоматизирует создание определений свойств, типов TypeScript и стилевых хуков, которые формируют основу поведенческого слоя компонента.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Развертывание конструктора`}),` — автоматически генерирует полный набор файлов, необходимых для реализации поведенческой логики компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматизация типизации`}),` — создает `,c.jsx(t.code,{children:`props.ts`}),`, `,c.jsx(t.code,{children:`types.ts`}),` и `,c.jsx(t.code,{children:`basicTypes.ts`}),` для обеспечения строгой типизации всех частей компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стилевой фундамент`}),` — создает начальный файл `,c.jsx(t.code,{children:`style.scss`}),`, совместимый с системой классов конструктора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация унифицированной логики`}),` — создает файлы `,c.jsx(t.code,{children:`.ts`}),` и `,c.jsx(t.code,{children:`.tsx`}),` для гибкой реализации логики компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Системная интеграция`}),` — автоматически обновляет `,c.jsx(t.code,{children:`package.json`}),` и создает экспорты библиотеки для нового конструктора.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации экземпляра генератора используйте конструктор. Он автоматически определяет целевую директорию внутри папки `,c.jsx(t.code,{children:`src/constructors`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command: string`}),` — уникальный идентификатор компонента (например, `,c.jsx(t.code,{children:`'button'`}),`, `,c.jsx(t.code,{children:`'list'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Record<string, string>`}),` — дополнительные параметры конфигурации в формате ключ-значение.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const generator = new DesignConstructor('button')
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — запускает полную последовательность создания директорий, генерации файлов и системной регистрации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsxs(t.p,{children:[`При инициализации `,c.jsx(t.code,{children:`DesignConstructor`}),` обрабатывает несколько файлов на основе шаблонов:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties.json`}),` — конфигурация маппинга для внутренних свойств конструктора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props.ts`}),` — определения свойств, включая типы и значения по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`types.ts`}),` и `,c.jsx(t.code,{children:`basicTypes.ts`}),` — интерфейсы TypeScript и определения типов для состояния и конфигурации компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style.scss`}),` — начальные определения стилей, связанные со структурой классов конструктора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Constructors.ts`}),` — основной файл реализации логики.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ConstructorsDesign.tsx`}),` — реализация визуального слоя/рендеринга с использованием TSX.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),` — точка входа для экспортов конструктора.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`жизненный-цикл-выполнения`,children:`Жизненный цикл выполнения`}),`
`,c.jsxs(t.p,{children:[`Процесс `,c.jsx(t.code,{children:`make()`}),` выполняется в строгом порядке для сохранения целостности данных:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Настройка директорий`}),`: определяет и подтверждает целевой путь в директории `,c.jsx(t.code,{children:`src/constructors`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация файлов`}),`: последовательно вызывает специализированные методы `,c.jsx(t.code,{children:`make[File]()`}),` для преобразования шаблонов в код проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Внутренняя интеграция`}),`: обновляет `,c.jsx(t.code,{children:`package.json`}),` проекта для предоставления доступа к новому конструктору.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Публикация библиотеки`}),`: генерирует файл экспорта в корневой директории библиотеки для обеспечения глобального использования.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};