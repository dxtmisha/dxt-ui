import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToSort - Сортировка дерева токенов`}),`
`,c.jsx(n.h1,{id:`класс-propertiestosort`,children:`Класс PropertiesToSort`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToSort`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToSort`}),` упорядочивает и сортирует элементы в дереве токенов дизайна в соответствии с предопределенными правилами, категориями, переменными и именами. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сортировка на основе правил`}),` — Сортирует свойства дизайна с использованием правил порядка, определенных в `,c.jsx(n.code,{children:`sortList`}),` на основе переменных и категорий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Иерархическое упорядочивание`}),` — Рекурсивно сортирует вложенные значения и дочерние ветки внутри контейнерных узлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез индексов`}),` — Назначает вычисленный числовой приоритет каждому токену для выполнения сортировки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет отсортированное дерево свойств в файл кэша `,c.jsx(n.code,{children:`048-sort`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSort(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-сортировки`,children:`Операции сортировки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для запуска сортировки структуры токенов дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(properties?: PropertyItemsItem): PropertyList`}),` — Рекурсивно обходит свойства и сортирует их дочерние массивы и значения свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCategoryName(item: PropertyItem): string`}),` — Возвращает форматированную строку категории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeys(item: PropertyItem): Item<number>`}),` — Возвращает строку индекса сортировки и вычисляет числовое значение веса порядка на основе правил `,c.jsx(n.code,{children:`sortList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`join(data: PropertiesSortList): PropertyList`}),` — Выполняет окончательную сортировку массива по весу/порядку и сопоставляет элементы обратно в отсортированный объект.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};