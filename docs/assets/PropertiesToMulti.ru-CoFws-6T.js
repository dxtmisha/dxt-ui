import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToMulti - Преобразование свойств с множеством значений`}),`
`,c.jsx(t.h1,{id:`класс-propertiestomulti`,children:`Класс PropertiesToMulti`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToMulti`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToMulti`}),` преобразует токены дизайна, содержащие несколько пользовательских свойств или состояний, в стандартизированные структуры, где значения сгруппированы под соответствующими именами ключей. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Преобразование множественных значений`}),` — Находит свойства с типом `,c.jsx(t.code,{children:`property`}),`, содержащие сложные вложенные значения, и реструктурирует их.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Продвижение состояний`}),` — Разрешает базовые значения (такие как переменные или состояния) и сопоставляет их со структурами модификаторов состояний.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет преобразованные структуры в файл кэша `,c.jsx(t.code,{children:`012-multi`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToMulti(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-преобразования`,children:`Операции преобразования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для получения свойств с несколькими значениями и перезаписи их дочерних элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): PropertyItemsItem[]`}),` — Фильтрует все активные элементы, возвращая только переменные свойств, которые обладают непустыми сложными объектами значений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(name: string, properties: PropertyList, isVar: boolean): void`}),` — Реструктурирует дочерние значения, переводя их свойства в структуры состояний и корректируя тип выходного свойства на основе `,c.jsx(t.code,{children:`isVar`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};