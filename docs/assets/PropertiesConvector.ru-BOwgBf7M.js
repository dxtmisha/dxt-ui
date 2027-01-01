import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesConvector - Трансформер семантических токенов`}),`
`,c.jsx(n.h1,{id:`класс-propertiesconvector`,children:`Класс PropertiesConvector`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesConvector`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesConvector`}),` — это специализированная статическая утилита, предназначенная для выполнения сложных семантических преобразований токенов дизайна. Он выступает в роли диспетчера для движка обработки токенов, определяя специфические типы свойств (такие как цвета, тени или типографика) и применяя специализированную логику преобразования для нормализации необработанных данных в пригодные для использования структуры дизайн-системы.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Семантическая диспетчеризация`}),` — автоматически направляет токены в специализированные конвертеры на основе метаданных их `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивный обход`}),` — глубоко обходит вложенные объекты свойств, гарантируя обработку всех дочерних токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Специализированные конвертеры`}),` — интегрирует выделенную логику для `,c.jsx(n.code,{children:`color`}),`, `,c.jsx(n.code,{children:`boxShadow`}),`, `,c.jsx(n.code,{children:`fontFamilies`}),` и `,c.jsx(n.code,{children:`typography`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Преобразование «на месте»`}),` — напрямую модифицирует объекты свойств для сохранения структурной целостности в процессе сборки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Являясь статической утилитой, `,c.jsx(n.code,{children:`PropertiesConvector`}),` не требует создания экземпляра. Доступ к его основной функции осуществляется напрямую.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Преобразование набора необработанных свойств
PropertiesConvector.to(rawProperties)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`трансформация`,children:`Трансформация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(properties): void`}),` — рекурсивно обрабатывает список свойств, применяя специфические для типа преобразования к каждому элементу.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`поток-диспетчеризации-преобразования`,children:`Поток диспетчеризации преобразования`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesConvector`}),` управляет жизненным циклом трансформации через стратегию рекурсивного сопоставления:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение типа`}),`: Для каждого элемента в предоставленном кластере свойств класс проверяет наличие соответствующего конвертера во внутреннем реестре (например, сопоставление `,c.jsx(n.code,{children:`color`}),` с `,c.jsx(n.code,{children:`convectorColor`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Специализированное выполнение`}),`: Если совпадение найдено, на элементе выполняется логика конкретного конвертера, преобразующая необработанные значения в финальные форматы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивное ветвление`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Если у элемента есть `,c.jsx(n.code,{children:`value`}),`, являющееся объектом, класс рекурсивно вызывает `,c.jsx(n.code,{children:`to()`}),` для этого объекта.`]}),`
`,c.jsx(n.li,{children:`Если сам элемент является объектом без распознанного типа, он продолжает обход для поиска вложенных токенов.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Целостность данных`}),`: Процесс гарантирует, что сложные структуры (такие как карты типографики или многослойные тени) будут полностью разрешены перед следующим этапом конвейера.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};