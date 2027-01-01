import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypescript - Анализатор метаданных типов`}),`
`,c.jsx(t.h1,{id:`класс-designtypescript`,children:`Класс DesignTypescript`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignTypescript`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignTypescript`}),` предоставляет высокоуровневую обертку вокруг TypeScript Compiler API, позволяя программно анализировать метаданные исходного кода. Он специализируется на извлечении структурированной информации из интерфейсов и псевдонимов типов, что делает его важным инструментом для генерации документации, схем валидации или оптимизированных определений типов для ИИ-помощников.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с Compiler API`}),` — бесшовное взаимодействие с внутренней программой и средством проверки типов TypeScript.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глубокое извлечение типов`}),` — разрешает сложные типы свойств, литеральные объединения и опциональность.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Получение документации`}),` — автоматически извлекает комментарии JSDoc для сохранения контекста, написанного разработчиком.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AST-парсинг`}),` — перемещается по абстрактному синтаксическому дереву (AST) для надежной идентификации интерфейсов и объявлений типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обнаружение литеральных значений`}),` — интеллектуально расширяет литеральные объединения в используемые строковые или числовые опции.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Инициализируйте анализатор, указав путь к исходному файлу TypeScript. Вы также можете указать пользовательские опции компилятора в соответствии с окружением вашего проекта.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — абсолютный или относительный путь к файлу `,c.jsx(t.code,{children:`.ts`}),` (по умолчанию `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ts.CompilerOptions`}),` — необязательная конфигурация компилятора TypeScript (по умолчанию `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const analyzer = new DesignTypescript('src/types/component.ts')
const types = analyzer.getTypes()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypes(): DesignTypescriptList`}),` — сканирует исходный файл и возвращает массив метаданных всех обнаруженных типов и интерфейсов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getType(name: string): DesignTypescriptItem | undefined`}),` — получает метаданные для конкретного типа или интерфейса по его имени.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`рабочий-процесс-анализа-метаданных`,children:`Рабочий процесс анализа метаданных`}),`
`,c.jsxs(t.p,{children:[`При анализе файла `,c.jsx(t.code,{children:`DesignTypescript`}),` выполняет следующие шаги:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Создание программы`}),`: инициализирует программу TypeScript и Type Checker для указанного файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обход узлов`}),`: посещает каждый узел в AST, специально разыскивая узлы `,c.jsx(t.code,{children:`TypeAliasDeclaration`}),` и `,c.jsx(t.code,{children:`InterfaceDeclaration`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение свойств`}),`: для каждого идентифицированного типа опрашивает Type Checker для получения его свойств (включая наследуемые).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез информации`}),`: для каждого свойства строит объект метаданных, содержащий:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Name`}),`: идентификатор свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type`}),`: чистое строковое представление типа (например, `,c.jsx(t.code,{children:`'string | number'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Options`}),`: если свойство является литеральным объединением, извлекает фактические значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Description`}),`: связанный комментарий JSDoc.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`роль-в-инструментарии`,children:`Роль в инструментарии`}),`
`,c.jsxs(t.p,{children:[`Этот класс часто используется другими генераторами (такими как `,c.jsx(t.code,{children:`DesignTypes`}),` или `,c.jsx(t.code,{children:`DesignCommand`}),`) для преодоления разрыва между статическим кодом и динамической логикой. Предоставляя чистый API к сложному компилятору TypeScript, он позволяет дизайн-системе оставаться «знающей типы» во всех её автоматизированных процессах.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};