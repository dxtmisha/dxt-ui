import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesConvector - Трансформер семантических токенов`}),`
`,c.jsx(t.h1,{id:`класс-propertiesconvector`,children:`Класс PropertiesConvector`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesConvector`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesConvector`}),` — это специализированная статическая утилита, предназначенная для выполнения сложных семантических преобразований токенов дизайна. Он выступает в роли диспетчера для движка обработки токенов, определяя специфические типы свойств (такие как цвета, тени или типографика) и применяя специализированную логику преобразования для нормализации необработанных данных в пригодные для использования структуры дизайн-системы.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Семантическая диспетчеризация`}),` — автоматически направляет токены в специализированные конвертеры на основе метаданных их `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивный обход`}),` — глубоко обходит вложенные объекты свойств, гарантируя обработку всех дочерних токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Специализированные конвертеры`}),` — интегрирует выделенную логику для `,c.jsx(t.code,{children:`color`}),`, `,c.jsx(t.code,{children:`boxShadow`}),`, `,c.jsx(t.code,{children:`fontFamilies`}),` и `,c.jsx(t.code,{children:`typography`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Преобразование «на месте»`}),` — напрямую модифицирует объекты свойств для сохранения структурной целостности в процессе сборки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Являясь статической утилитой, `,c.jsx(t.code,{children:`PropertiesConvector`}),` не требует создания экземпляра. Доступ к его основной функции осуществляется напрямую.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Преобразование набора необработанных свойств
PropertiesConvector.to(rawProperties)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`трансформация`,children:`Трансформация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(properties): void`}),` — рекурсивно обрабатывает список свойств, применяя специфические для типа преобразования к каждому элементу.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`поток-диспетчеризации-преобразования`,children:`Поток диспетчеризации преобразования`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesConvector`}),` управляет жизненным циклом трансформации через стратегию рекурсивного сопоставления:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение типа`}),`: Для каждого элемента в предоставленном кластере свойств класс проверяет наличие соответствующего конвертера во внутреннем реестре (например, сопоставление `,c.jsx(t.code,{children:`color`}),` с `,c.jsx(t.code,{children:`convectorColor`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Специализированное выполнение`}),`: Если совпадение найдено, на элементе выполняется логика конкретного конвертера, преобразующая необработанные значения в финальные форматы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивное ветвление`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Если у элемента есть `,c.jsx(t.code,{children:`value`}),`, являющееся объектом, класс рекурсивно вызывает `,c.jsx(t.code,{children:`to()`}),` для этого объекта.`]}),`
`,c.jsx(t.li,{children:`Если сам элемент является объектом без распознанного типа, он продолжает обход для поиска вложенных токенов.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Целостность данных`}),`: Процесс гарантирует, что сложные структуры (такие как карты типографики или многослойные тени) будут полностью разрешены перед следующим этапом конвейера.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};