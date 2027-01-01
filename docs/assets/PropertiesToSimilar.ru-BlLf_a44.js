import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToSimilar - Наследование атрибутов родственных токенов`}),`
`,c.jsx(n.h1,{id:`класс-propertiestosimilar`,children:`Класс PropertiesToSimilar`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToSimilar`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToSimilar`}),` ищет на родительских уровнях дерева токенов дизайна похожие свойства (с совпадающими именами) для наследования их типов и правил переименования. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Наследование атрибутов`}),` — Позволяет токенам наследовать форматы переименования и переменные свойств из совпадающих путей предков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация исключений`}),` — Автоматически блокирует наследование от узлов, обозначенных как пространства имен `,c.jsx(n.code,{children:`classType`}),` или `,c.jsx(n.code,{children:`subclass`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Восходящий поиск`}),` — Рекурсивно сканирует родительские элементы в обратном порядке (снизу вверх) для поиска подходящих атрибутов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет обновленную структуру токенов в файл кэша `,c.jsx(n.code,{children:`010-similar`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSimilar(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-наследования`,children:`Операции наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для обхода всех свойств и применения унаследованных значений от предков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParent(name: string, item: PropertyItem, parents: PropertyItemsParent[]): PropertyItem | undefined`}),` — Оценивает совпадающие родительские структуры для поиска кандидата на наследование атрибутов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(item: PropertyItem): boolean`}),` — Проверяет, подходит ли элемент токена (является ли переменной или свойством) для наследования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isException(item?: PropertyItem): boolean`}),` — Возвращает true, если тип токена соответствует одному из заблокированных исключений пространств имен.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};