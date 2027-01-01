import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/2. База данных и запросы`}),`
`,c.jsx(t.h1,{id:`база-данных-и-запросы`,children:`База данных и запросы`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` работает с PostgreSQL через Drizzle ORM и инкапсулирует подключения, построение запросов и операции с сущностями в переиспользуемые классы и хелперы.`]}),`
`,c.jsxs(t.h2,{id:`управление-подключением-cmsdbinstance-и-usecmsdb`,children:[`Управление подключением (`,c.jsx(t.code,{children:`CmsDbInstance`}),` и `,c.jsx(t.code,{children:`useCmsDb`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbInstance`}),` управляет жизненным циклом экземпляра Drizzle `,c.jsx(t.code,{children:`CmsDb`}),` и строкой подключения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useCmsDb`}),` возвращает активный экземпляр базы данных для серверных обработчиков и сервисов.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { CmsDbInstance, useCmsDb } from '@dxtmisha/cms-api'

// Standalone instance
const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)

// Shared instance
const { setCmsDbConnectionString, getCmsDb } = useCmsDb()
setCmsDbConnectionString(process.env.DATABASE_URL)
const db = getCmsDb()
`})}),`
`,c.jsxs(t.h2,{id:`построитель-запросов-cmsdbquery-и-cmsdbrelation`,children:[`Построитель запросов (`,c.jsx(t.code,{children:`CmsDbQuery`}),` и `,c.jsx(t.code,{children:`CmsDbRelation`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbQuery`}),` формирует типизированные запросы SELECT, INSERT, UPDATE и DELETE с пагинацией, сортировкой, поиском и фильтрацией по системному статусу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbRelation`}),` упрощает работу со связями «многие ко многим» (например, пользователь–роль и роль–право).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-абстрактных-классов`,children:`Иерархия абстрактных классов`}),`
`,c.jsx(t.p,{children:`Менеджеры и сущности построены на модульных базовых классах:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Базовые классы и элементы`}),`: `,c.jsx(t.code,{children:`CmsDbAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbCodeAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbUserRoleAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbUserPermissionAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Списки и фильтрация`}),`: `,c.jsx(t.code,{children:`CmsDbListAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListLimitAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListOrderAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListSearchAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListSelectAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListWhereAbstract`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`схема-и-вспомогательные-функции`,children:`Схема и вспомогательные функции`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Колонки схемы`}),`: `,c.jsx(t.code,{children:`getCmsBaseColumns`}),`, `,c.jsx(t.code,{children:`getCmsBasicInfoColumns`}),`, `,c.jsx(t.code,{children:`getCmsIdColumn`}),`, `,c.jsx(t.code,{children:`getCmsCodeColumn`}),`, `,c.jsx(t.code,{children:`getCmsNameColumn`}),`, `,c.jsx(t.code,{children:`getCmsDescriptionColumn`}),`, `,c.jsx(t.code,{children:`getCmsMetadataColumn`}),`, `,c.jsx(t.code,{children:`getCmsSystemStatusColumn`}),`, `,c.jsx(t.code,{children:`getCmsCreatedOriginColumn`}),`, `,c.jsx(t.code,{children:`getCmsTimestampColumns`}),`, `,c.jsx(t.code,{children:`getCmsCreatedAtColumn`}),`, `,c.jsx(t.code,{children:`getCmsUpdatedAtColumn`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Хелперы запросов`}),`: `,c.jsx(t.code,{children:`escapeCmsSearchPattern`}),`, `,c.jsx(t.code,{children:`toIds`}),`, `,c.jsx(t.code,{children:`toCodes`}),`, `,c.jsx(t.code,{children:`toColumnKey`}),`, `,c.jsx(t.code,{children:`toOrderBy`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};