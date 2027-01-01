import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToSubclass - Преобразование селекторов подклассов BEM`}),`
`,c.jsx(t.h1,{id:`класс-propertiestosubclass`,children:`Класс PropertiesToSubclass`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToSubclass`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToSubclass`}),` преобразует токены дизайна, обозначающие подклассы (типа `,c.jsx(t.code,{children:`PropertyType.subclass`}),`), во вложенные селекторы классов элементов BEM (такие как `,c.jsx(t.code,{children:`&__subclass`}),`). Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез селекторов BEM`}),` — Преобразует узлы токенов подклассов во вложенные в родителя селекторы элементов SCSS (`,c.jsx(t.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение иерархии`}),` — Проверяет уровни предков, чтобы убедиться, что классы BEM вложены правильно в соответствии со структурами компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет сопоставление селекторов подклассов в файл кэша `,c.jsx(t.code,{children:`036-subclass`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSubclass(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`жизненный-цикл-и-вспомогательные-методы`,children:`Жизненный цикл и вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для поиска всех переменных типа `,c.jsx(t.code,{children:`subclass`}),` и перезаписи их селекторов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isParentState(parents: PropertyItemsItem['parents']): boolean`}),` — Определяет, является ли непосредственный родительский элемент в пути контейнером состояния или модификатора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Разрешает селектор подкласса, добавляя форматирование BEM (`,c.jsx(t.code,{children:`&__`}),` или `,c.jsx(t.code,{children:`& .`}),`) на основе конфигурации верхнего уровня и путей предков.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};