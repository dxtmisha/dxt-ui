import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToVariable - Разрешение типов свойств токенов`}),`
`,c.jsx(t.h1,{id:`класс-propertiestovariable`,children:`Класс PropertiesToVariable`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToVariable`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToVariable`}),` анализирует свойства в дереве токенов дизайна для динамического разрешения и назначения соответствующих им классификаций `,c.jsx(t.code,{children:`PropertyType`}),` на основе иерархии, имен и значений. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамический вывод типов`}),` — Назначает токенам точные флаги типов свойств (например, `,c.jsx(t.code,{children:`var`}),`, `,c.jsx(t.code,{children:`property`}),`, `,c.jsx(t.code,{children:`selector`}),`, `,c.jsx(t.code,{children:`subclass`}),`, `,c.jsx(t.code,{children:`none`}),`), сопоставляя их со списками совместимости CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Иерархическая классификация`}),` — Обходит родительские узлы для наследования классификаций и разрешает оболочки компонентов и дизайна верхнего уровня.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение селекторов и псевдоэлементов`}),` — Сопоставляет имена токенов со списками стандартных селекторов и псевдоэлементов CSS (таких как `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`::before`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет разрешенные типы переменных в файл кэша `,c.jsx(t.code,{children:`008-variable`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToVariable(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-разрешения-типов`,children:`Операции разрешения типов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для итерации по всем свойствам и назначения разрешенных классификаций типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCategory(item: PropertyItem): PropertyType | undefined`}),` — Выводит тип на основе категорий, таких как `,c.jsx(t.code,{children:`root`}),` или `,c.jsx(t.code,{children:`theme`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByMain(design: string, component: string | undefined, name: string): PropertyType | undefined`}),` — Проверяет, представляет ли токен основную оболочку дизайна или пространства имен компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByProperty(name: string): PropertyType | undefined`}),` — Сопоставляет имя токена со стандартным списком свойств CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBySelector(name: string): PropertyType | undefined`}),` — Сопоставляет имя токена со стандартными псевдоклассами CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBySubclass(item: PropertyItem): PropertyType | undefined`}),` — Идентифицирует структуры подклассов на основе пустых конфигураций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByVarParent(parent?: PropertyItem): PropertyType | undefined`}),` — Наследует классификацию `,c.jsx(t.code,{children:`var`}),`, если родительский элемент имеет тип переменной.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByNone(item: PropertyItem): PropertyType | undefined`}),` — Возвращает тип `,c.jsx(t.code,{children:`none`}),`, если токен имеет явную конфигурацию скрытого типа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByVirtual(name: string): PropertyType | undefined`}),` — Сопоставляет имя токена со стандартными псевдоэлементами CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findType(name: string, item: PropertyItem): PropertyType`}),` — Центральный оркестратор, запускающий все дочерние сопоставители для определения окончательного типа свойства.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};