import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToVariable - Разрешение типов свойств токенов`}),`
`,c.jsx(n.h1,{id:`класс-propertiestovariable`,children:`Класс PropertiesToVariable`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToVariable`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToVariable`}),` анализирует свойства в дереве токенов дизайна для динамического разрешения и назначения соответствующих им классификаций `,c.jsx(n.code,{children:`PropertyType`}),` на основе иерархии, имен и значений. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамический вывод типов`}),` — Назначает токенам точные флаги типов свойств (например, `,c.jsx(n.code,{children:`var`}),`, `,c.jsx(n.code,{children:`property`}),`, `,c.jsx(n.code,{children:`selector`}),`, `,c.jsx(n.code,{children:`subclass`}),`, `,c.jsx(n.code,{children:`none`}),`), сопоставляя их со списками совместимости CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Иерархическая классификация`}),` — Обходит родительские узлы для наследования классификаций и разрешает оболочки компонентов и дизайна верхнего уровня.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение селекторов и псевдоэлементов`}),` — Сопоставляет имена токенов со списками стандартных селекторов и псевдоэлементов CSS (таких как `,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`::before`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет разрешенные типы переменных в файл кэша `,c.jsx(n.code,{children:`008-variable`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToVariable(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-разрешения-типов`,children:`Операции разрешения типов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для итерации по всем свойствам и назначения разрешенных классификаций типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCategory(item: PropertyItem): PropertyType | undefined`}),` — Выводит тип на основе категорий, таких как `,c.jsx(n.code,{children:`root`}),` или `,c.jsx(n.code,{children:`theme`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByMain(design: string, component: string | undefined, name: string): PropertyType | undefined`}),` — Проверяет, представляет ли токен основную оболочку дизайна или пространства имен компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByProperty(name: string): PropertyType | undefined`}),` — Сопоставляет имя токена со стандартным списком свойств CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBySelector(name: string): PropertyType | undefined`}),` — Сопоставляет имя токена со стандартными псевдоклассами CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBySubclass(item: PropertyItem): PropertyType | undefined`}),` — Идентифицирует структуры подклассов на основе пустых конфигураций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByVarParent(parent?: PropertyItem): PropertyType | undefined`}),` — Наследует классификацию `,c.jsx(n.code,{children:`var`}),`, если родительский элемент имеет тип переменной.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByNone(item: PropertyItem): PropertyType | undefined`}),` — Возвращает тип `,c.jsx(n.code,{children:`none`}),`, если токен имеет явную конфигурацию скрытого типа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByVirtual(name: string): PropertyType | undefined`}),` — Сопоставляет имя токена со стандартными псевдоэлементами CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findType(name: string, item: PropertyItem): PropertyType`}),` — Центральный оркестратор, запускающий все дочерние сопоставители для определения окончательного типа свойства.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};