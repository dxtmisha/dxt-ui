import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToDrag - Преобразование переноса свойств`}),`
`,c.jsx(n.h1,{id:`класс-propertiestodrag`,children:`Класс PropertiesToDrag`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToDrag`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToDrag`}),` управляет переносом и перемещением свойств из одной ветки дерева токенов дизайна в другую на основе директивы `,c.jsx(n.code,{children:`drag`}),`. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Правила перемещения`}),` — Переносит элементы свойств в соответствии с путями, определенными в директивах `,c.jsx(n.code,{children:`drag`}),` (используя относительные сегменты путей `,c.jsx(n.code,{children:`.`}),` или `,c.jsx(n.code,{children:`..`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез целей переноса`}),` — Автоматически создает целевые директории и структуры, используя определения `,c.jsx(n.code,{children:`dragSetting`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Атомарный перенос значений`}),` — Объединяет значения с целевыми элементами, безопасно удаляя их из исходных позиций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет перемещенное дерево свойств в файл кэша `,c.jsx(n.code,{children:`007-03-drag`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToDrag(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-переноса`,children:`Операции переноса`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для запуска чтения и преобразования веток свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDragSetting(property: PropertyItemsItem): Record<string, PropertyItem> | undefined`}),` — Оценивает конфигурацию `,c.jsx(n.code,{children:`dragSetting`}),` для получения свойств шаблона, представляющих целевые местоположения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(properties?: PropertyItemsItem): void`}),` — Рекурсивно обходит дерево свойств для поиска и обработки узлов, предназначенных для переноса (`,c.jsx(n.code,{children:`drag`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`drag(parents: PropertyItemsParent[], item: PropertyItem, setting: Record<string, PropertyItem>): PropertyItem | undefined`}),` — Выполняет поиск пути (`,c.jsx(n.code,{children:`.`}),` для корня, `,c.jsx(n.code,{children:`..`}),` для родителя) для определения точного целевого узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGo(item: PropertyItem, itemDrag: PropertyItem): boolean`}),` — Копирует свойства и значения из исходного элемента в целевой элемент.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};