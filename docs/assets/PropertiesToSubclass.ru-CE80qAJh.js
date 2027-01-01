import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToSubclass - Преобразование селекторов подклассов BEM`}),`
`,c.jsx(n.h1,{id:`класс-propertiestosubclass`,children:`Класс PropertiesToSubclass`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToSubclass`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToSubclass`}),` преобразует токены дизайна, обозначающие подклассы (типа `,c.jsx(n.code,{children:`PropertyType.subclass`}),`), во вложенные селекторы классов элементов BEM (такие как `,c.jsx(n.code,{children:`&__subclass`}),`). Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез селекторов BEM`}),` — Преобразует узлы токенов подклассов во вложенные в родителя селекторы элементов SCSS (`,c.jsx(n.code,{children:`&__element`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение иерархии`}),` — Проверяет уровни предков, чтобы убедиться, что классы BEM вложены правильно в соответствии со структурами компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет сопоставление селекторов подклассов в файл кэша `,c.jsx(n.code,{children:`036-subclass`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSubclass(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`жизненный-цикл-и-вспомогательные-методы`,children:`Жизненный цикл и вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для поиска всех переменных типа `,c.jsx(n.code,{children:`subclass`}),` и перезаписи их селекторов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isParentState(parents: PropertyItemsItem['parents']): boolean`}),` — Определяет, является ли непосредственный родительский элемент в пути контейнером состояния или модификатора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Разрешает селектор подкласса, добавляя форматирование BEM (`,c.jsx(n.code,{children:`&__`}),` или `,c.jsx(n.code,{children:`& .`}),`) на основе конфигурации верхнего уровня и путей предков.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};