import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToSimilar - Наследование атрибутов родственных токенов`}),`
`,c.jsx(t.h1,{id:`класс-propertiestosimilar`,children:`Класс PropertiesToSimilar`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToSimilar`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToSimilar`}),` ищет на родительских уровнях дерева токенов дизайна похожие свойства (с совпадающими именами) для наследования их типов и правил переименования. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Наследование атрибутов`}),` — Позволяет токенам наследовать форматы переименования и переменные свойств из совпадающих путей предков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация исключений`}),` — Автоматически блокирует наследование от узлов, обозначенных как пространства имен `,c.jsx(t.code,{children:`classType`}),` или `,c.jsx(t.code,{children:`subclass`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Восходящий поиск`}),` — Рекурсивно сканирует родительские элементы в обратном порядке (снизу вверх) для поиска подходящих атрибутов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет обновленную структуру токенов в файл кэша `,c.jsx(t.code,{children:`010-similar`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSimilar(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-наследования`,children:`Операции наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для обхода всех свойств и применения унаследованных значений от предков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParent(name: string, item: PropertyItem, parents: PropertyItemsParent[]): PropertyItem | undefined`}),` — Оценивает совпадающие родительские структуры для поиска кандидата на наследование атрибутов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(item: PropertyItem): boolean`}),` — Проверяет, подходит ли элемент токена (является ли переменной или свойством) для наследования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isException(item?: PropertyItem): boolean`}),` — Возвращает true, если тип токена соответствует одному из заблокированных исключений пространств имен.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};