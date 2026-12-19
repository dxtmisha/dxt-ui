import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbListOrderAbstract - Сортировка списка (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdblistorderabstract`,children:`Класс CmsDbListOrderAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbListOrderAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он управляет композиционным списком выражений SQL `,c.jsx(n.code,{children:`ORDER BY`}),` (`,c.jsx(n.code,{children:`orderBy`}),`) и предоставляет защищённый хелпер `,c.jsx(n.code,{children:`toSqlList()`}),` для фильтрации необязательных SQL-выражений.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — возвращает поверхностную копию активных выражений `,c.jsx(n.code,{children:`ORDER BY`}),` или `,c.jsx(n.code,{children:`undefined`}),` при сортировке по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — заменяет активные выражения `,c.jsx(n.code,{children:`ORDER BY`}),` (игнорируя `,c.jsx(n.code,{children:`undefined`}),`) или очищает их при передаче `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — добавляет заданное SQL-выражение сортировки к текущему списку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — сбрасывает активную сортировку и очищает пагинацию и проекцию колонок через `,c.jsx(n.code,{children:`super.reset()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`защищённые-хелперы`,children:`Защищённые хелперы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSqlList(value?: SQL | readonly (SQL | undefined)[]): SQL[]`}),` — нормализует одиночное SQL-выражение или массив необязательных выражений в плотный массив `,c.jsx(n.code,{children:`SQL[]`}),` без мутации входных данных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` -> `,c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` -> `,c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — базовая привязка, `,c.jsx(n.code,{children:`select`}),` и пагинация.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — добавляет сортировку SQL `,c.jsx(n.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — расширяет `,c.jsx(n.code,{children:`CmsDbListOrderAbstract`}),` фильтрацией SQL `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};