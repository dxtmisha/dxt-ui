import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToClone - Преобразование наследования параметров`}),`
`,c.jsx(t.h1,{id:`класс-propertiestoclone`,children:`Класс PropertiesToClone`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToClone`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToClone`}),` дублирует параметры и структуры конфигурации из родительских элементов в соответствующие дочерние свойства. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Каскадная конфигурация`}),` — Клонирует настройки, помеченные флагом `,c.jsx(t.code,{children:`settingClone`}),`, вниз по дереву свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глубокий обход`}),` — Рекурсивно сканирует и наследует атрибуты для похожих свойств у потомков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Игнорирование типов`}),` — Автоматически игнорирует типы переменных и свойств при клонировании во избежание перезаписи значений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет состояние обработанных свойств в файл кэша `,c.jsx(t.code,{children:`007-01-clone`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToClone(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-клонирования`,children:`Операции клонирования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для обхода всех свойств и применения клонирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findItem(parent: PropertyItem, name: string): PropertyItem[]`}),` — Рекурсивно ищет похожие записи свойств на уровнях потомков родительского элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(original: PropertyItem, properties: PropertyItem[]): void`}),` — Выполняет внедрение атрибутов, объединяя свойства оригинального элемента без перезаписи существующих данных.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};