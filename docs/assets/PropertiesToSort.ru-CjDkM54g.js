import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToSort - Сортировка дерева токенов`}),`
`,c.jsx(t.h1,{id:`класс-propertiestosort`,children:`Класс PropertiesToSort`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToSort`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToSort`}),` упорядочивает и сортирует элементы в дереве токенов дизайна в соответствии с предопределенными правилами, категориями, переменными и именами. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сортировка на основе правил`}),` — Сортирует свойства дизайна с использованием правил порядка, определенных в `,c.jsx(t.code,{children:`sortList`}),` на основе переменных и категорий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Иерархическое упорядочивание`}),` — Рекурсивно сортирует вложенные значения и дочерние ветки внутри контейнерных узлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез индексов`}),` — Назначает вычисленный числовой приоритет каждому токену для выполнения сортировки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет отсортированное дерево свойств в файл кэша `,c.jsx(t.code,{children:`048-sort`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSort(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-сортировки`,children:`Операции сортировки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для запуска сортировки структуры токенов дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(properties?: PropertyItemsItem): PropertyList`}),` — Рекурсивно обходит свойства и сортирует их дочерние массивы и значения свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCategoryName(item: PropertyItem): string`}),` — Возвращает форматированную строку категории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeys(item: PropertyItem): Item<number>`}),` — Возвращает строку индекса сортировки и вычисляет числовое значение веса порядка на основе правил `,c.jsx(t.code,{children:`sortList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`join(data: PropertiesSortList): PropertyList`}),` — Выполняет окончательную сортировку массива по весу/порядку и сопоставляет элементы обратно в отсортированный объект.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};