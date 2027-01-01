import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypescript - Анализатор метаданных типов`}),`
`,c.jsx(n.h1,{id:`класс-designtypescript`,children:`Класс DesignTypescript`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignTypescript`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignTypescript`}),` предоставляет высокоуровневую обертку вокруг TypeScript Compiler API, позволяя программно анализировать метаданные исходного кода. Он специализируется на извлечении структурированной информации из интерфейсов и псевдонимов типов, что делает его важным инструментом для генерации документации, схем валидации или оптимизированных определений типов для ИИ-помощников.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с Compiler API`}),` — бесшовное взаимодействие с внутренней программой и средством проверки типов TypeScript.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глубокое извлечение типов`}),` — разрешает сложные типы свойств, литеральные объединения и опциональность.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Получение документации`}),` — автоматически извлекает комментарии JSDoc для сохранения контекста, написанного разработчиком.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AST-парсинг`}),` — перемещается по абстрактному синтаксическому дереву (AST) для надежной идентификации интерфейсов и объявлений типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обнаружение литеральных значений`}),` — интеллектуально расширяет литеральные объединения в используемые строковые или числовые опции.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Инициализируйте анализатор, указав путь к исходному файлу TypeScript. Вы также можете указать пользовательские опции компилятора в соответствии с окружением вашего проекта.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — абсолютный или относительный путь к файлу `,c.jsx(n.code,{children:`.ts`}),` (по умолчанию `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ts.CompilerOptions`}),` — необязательная конфигурация компилятора TypeScript (по умолчанию `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const analyzer = new DesignTypescript('src/types/component.ts')
const types = analyzer.getTypes()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypes(): DesignTypescriptList`}),` — сканирует исходный файл и возвращает массив метаданных всех обнаруженных типов и интерфейсов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(name: string): DesignTypescriptItem | undefined`}),` — получает метаданные для конкретного типа или интерфейса по его имени.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`рабочий-процесс-анализа-метаданных`,children:`Рабочий процесс анализа метаданных`}),`
`,c.jsxs(n.p,{children:[`При анализе файла `,c.jsx(n.code,{children:`DesignTypescript`}),` выполняет следующие шаги:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Создание программы`}),`: инициализирует программу TypeScript и Type Checker для указанного файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обход узлов`}),`: посещает каждый узел в AST, специально разыскивая узлы `,c.jsx(n.code,{children:`TypeAliasDeclaration`}),` и `,c.jsx(n.code,{children:`InterfaceDeclaration`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение свойств`}),`: для каждого идентифицированного типа опрашивает Type Checker для получения его свойств (включая наследуемые).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез информации`}),`: для каждого свойства строит объект метаданных, содержащий:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Name`}),`: идентификатор свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type`}),`: чистое строковое представление типа (например, `,c.jsx(n.code,{children:`'string | number'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Options`}),`: если свойство является литеральным объединением, извлекает фактические значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Description`}),`: связанный комментарий JSDoc.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`роль-в-инструментарии`,children:`Роль в инструментарии`}),`
`,c.jsxs(n.p,{children:[`Этот класс часто используется другими генераторами (такими как `,c.jsx(n.code,{children:`DesignTypes`}),` или `,c.jsx(n.code,{children:`DesignCommand`}),`) для преодоления разрыва между статическим кодом и динамической логикой. Предоставляя чистый API к сложному компилятору TypeScript, он позволяет дизайн-системе оставаться «знающей типы» во всех её автоматизированных процессах.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};