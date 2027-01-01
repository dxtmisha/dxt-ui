import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToDrag - Преобразование переноса свойств`}),`
`,c.jsx(t.h1,{id:`класс-propertiestodrag`,children:`Класс PropertiesToDrag`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToDrag`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToDrag`}),` управляет переносом и перемещением свойств из одной ветки дерева токенов дизайна в другую на основе директивы `,c.jsx(t.code,{children:`drag`}),`. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Правила перемещения`}),` — Переносит элементы свойств в соответствии с путями, определенными в директивах `,c.jsx(t.code,{children:`drag`}),` (используя относительные сегменты путей `,c.jsx(t.code,{children:`.`}),` или `,c.jsx(t.code,{children:`..`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез целей переноса`}),` — Автоматически создает целевые директории и структуры, используя определения `,c.jsx(t.code,{children:`dragSetting`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Атомарный перенос значений`}),` — Объединяет значения с целевыми элементами, безопасно удаляя их из исходных позиций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет перемещенное дерево свойств в файл кэша `,c.jsx(t.code,{children:`007-03-drag`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToDrag(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-переноса`,children:`Операции переноса`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для запуска чтения и преобразования веток свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDragSetting(property: PropertyItemsItem): Record<string, PropertyItem> | undefined`}),` — Оценивает конфигурацию `,c.jsx(t.code,{children:`dragSetting`}),` для получения свойств шаблона, представляющих целевые местоположения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(properties?: PropertyItemsItem): void`}),` — Рекурсивно обходит дерево свойств для поиска и обработки узлов, предназначенных для переноса (`,c.jsx(t.code,{children:`drag`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`drag(parents: PropertyItemsParent[], item: PropertyItem, setting: Record<string, PropertyItem>): PropertyItem | undefined`}),` — Выполняет поиск пути (`,c.jsx(t.code,{children:`.`}),` для корня, `,c.jsx(t.code,{children:`..`}),` для родителя) для определения точного целевого узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGo(item: PropertyItem, itemDrag: PropertyItem): boolean`}),` — Копирует свойства и значения из исходного элемента в целевой элемент.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};