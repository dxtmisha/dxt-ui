import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignConstructor - Генератор конструктора дизайна`}),`
`,c.jsx(n.h1,{id:`класс-designconstructor`,children:`Класс DesignConstructor`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignConstructor`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignConstructor`}),` — это специализированная реализация `,c.jsx(n.code,{children:`DesignCommand`}),`, ориентированная на генерацию внутренней логики и «конструкторов» компонентов. Он автоматизирует создание определений свойств, типов TypeScript и стилевых хуков, которые формируют основу поведенческого слоя компонента.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Развертывание конструктора`}),` — автоматически генерирует полный набор файлов, необходимых для реализации поведенческой логики компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматизация типизации`}),` — создает `,c.jsx(n.code,{children:`props.ts`}),`, `,c.jsx(n.code,{children:`types.ts`}),` и `,c.jsx(n.code,{children:`basicTypes.ts`}),` для обеспечения строгой типизации всех частей компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стилевой фундамент`}),` — создает начальный файл `,c.jsx(n.code,{children:`style.scss`}),`, совместимый с системой классов конструктора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация унифицированной логики`}),` — создает файлы `,c.jsx(n.code,{children:`.ts`}),` и `,c.jsx(n.code,{children:`.tsx`}),` для гибкой реализации логики компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Системная интеграция`}),` — автоматически обновляет `,c.jsx(n.code,{children:`package.json`}),` и создает экспорты библиотеки для нового конструктора.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации экземпляра генератора используйте конструктор. Он автоматически определяет целевую директорию внутри папки `,c.jsx(n.code,{children:`src/constructors`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — уникальный идентификатор компонента (например, `,c.jsx(n.code,{children:`'button'`}),`, `,c.jsx(n.code,{children:`'list'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Record<string, string>`}),` — дополнительные параметры конфигурации в формате ключ-значение.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const generator = new DesignConstructor('button')
generator.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — запускает полную последовательность создания директорий, генерации файлов и системной регистрации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsxs(n.p,{children:[`При инициализации `,c.jsx(n.code,{children:`DesignConstructor`}),` обрабатывает несколько файлов на основе шаблонов:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties.json`}),` — конфигурация маппинга для внутренних свойств конструктора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),` — определения свойств, включая типы и значения по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`types.ts`}),` и `,c.jsx(n.code,{children:`basicTypes.ts`}),` — интерфейсы TypeScript и определения типов для состояния и конфигурации компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style.scss`}),` — начальные определения стилей, связанные со структурой классов конструктора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Constructors.ts`}),` — основной файл реализации логики.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ConstructorsDesign.tsx`}),` — реализация визуального слоя/рендеринга с использованием TSX.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),` — точка входа для экспортов конструктора.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`жизненный-цикл-выполнения`,children:`Жизненный цикл выполнения`}),`
`,c.jsxs(n.p,{children:[`Процесс `,c.jsx(n.code,{children:`make()`}),` выполняется в строгом порядке для сохранения целостности данных:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Настройка директорий`}),`: определяет и подтверждает целевой путь в директории `,c.jsx(n.code,{children:`src/constructors`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация файлов`}),`: последовательно вызывает специализированные методы `,c.jsx(n.code,{children:`make[File]()`}),` для преобразования шаблонов в код проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Внутренняя интеграция`}),`: обновляет `,c.jsx(n.code,{children:`package.json`}),` проекта для предоставления доступа к новому конструктору.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Публикация библиотеки`}),`: генерирует файл экспорта в корневой директории библиотеки для обеспечения глобального использования.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};