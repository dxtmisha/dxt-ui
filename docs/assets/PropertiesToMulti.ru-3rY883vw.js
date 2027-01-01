import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToMulti - Преобразование свойств с множеством значений`}),`
`,c.jsx(n.h1,{id:`класс-propertiestomulti`,children:`Класс PropertiesToMulti`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToMulti`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToMulti`}),` преобразует токены дизайна, содержащие несколько пользовательских свойств или состояний, в стандартизированные структуры, где значения сгруппированы под соответствующими именами ключей. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Преобразование множественных значений`}),` — Находит свойства с типом `,c.jsx(n.code,{children:`property`}),`, содержащие сложные вложенные значения, и реструктурирует их.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Продвижение состояний`}),` — Разрешает базовые значения (такие как переменные или состояния) и сопоставляет их со структурами модификаторов состояний.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет преобразованные структуры в файл кэша `,c.jsx(n.code,{children:`012-multi`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToMulti(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-преобразования`,children:`Операции преобразования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для получения свойств с несколькими значениями и перезаписи их дочерних элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): PropertyItemsItem[]`}),` — Фильтрует все активные элементы, возвращая только переменные свойств, которые обладают непустыми сложными объектами значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(name: string, properties: PropertyList, isVar: boolean): void`}),` — Реструктурирует дочерние значения, переводя их свойства в структуры состояний и корректируя тип выходного свойства на основе `,c.jsx(n.code,{children:`isVar`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};