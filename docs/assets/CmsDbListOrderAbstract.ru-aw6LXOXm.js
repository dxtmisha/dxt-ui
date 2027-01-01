import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbListOrderAbstract - Сортировка списка (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdblistorderabstract`,children:`Класс CmsDbListOrderAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbListOrderAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он управляет композиционным списком выражений SQL `,c.jsx(t.code,{children:`ORDER BY`}),` (`,c.jsx(t.code,{children:`orderBy`}),`) и предоставляет защищённый хелпер `,c.jsx(t.code,{children:`toSqlList()`}),` для фильтрации необязательных SQL-выражений.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — возвращает поверхностную копию активных выражений `,c.jsx(t.code,{children:`ORDER BY`}),` или `,c.jsx(t.code,{children:`undefined`}),` при сортировке по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — заменяет активные выражения `,c.jsx(t.code,{children:`ORDER BY`}),` (игнорируя `,c.jsx(t.code,{children:`undefined`}),`) или очищает их при передаче `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — добавляет заданное SQL-выражение сортировки к текущему списку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — сбрасывает активную сортировку и очищает пагинацию и проекцию колонок через `,c.jsx(t.code,{children:`super.reset()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`защищённые-хелперы`,children:`Защищённые хелперы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSqlList(value?: SQL | readonly (SQL | undefined)[]): SQL[]`}),` — нормализует одиночное SQL-выражение или массив необязательных выражений в плотный массив `,c.jsx(t.code,{children:`SQL[]`}),` без мутации входных данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` -> `,c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` -> `,c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — базовая привязка, `,c.jsx(t.code,{children:`select`}),` и пагинация.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — добавляет сортировку SQL `,c.jsx(t.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — расширяет `,c.jsx(t.code,{children:`CmsDbListOrderAbstract`}),` фильтрацией SQL `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};