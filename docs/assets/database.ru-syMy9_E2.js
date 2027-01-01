import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/2. База данных и запросы`}),`
`,c.jsx(n.h1,{id:`база-данных-и-запросы`,children:`База данных и запросы`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` работает с PostgreSQL через Drizzle ORM и инкапсулирует подключения, построение запросов и операции с сущностями в переиспользуемые классы и хелперы.`]}),`
`,c.jsxs(n.h2,{id:`управление-подключением-cmsdbinstance-и-usecmsdb`,children:[`Управление подключением (`,c.jsx(n.code,{children:`CmsDbInstance`}),` и `,c.jsx(n.code,{children:`useCmsDb`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbInstance`}),` управляет жизненным циклом экземпляра Drizzle `,c.jsx(n.code,{children:`CmsDb`}),` и строкой подключения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useCmsDb`}),` возвращает активный экземпляр базы данных для серверных обработчиков и сервисов.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { CmsDbInstance, useCmsDb } from '@dxtmisha/cms-api'

// Standalone instance
const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)

// Shared instance
const { setCmsDbConnectionString, getCmsDb } = useCmsDb()
setCmsDbConnectionString(process.env.DATABASE_URL)
const db = getCmsDb()
`})}),`
`,c.jsxs(n.h2,{id:`построитель-запросов-cmsdbquery-и-cmsdbrelation`,children:[`Построитель запросов (`,c.jsx(n.code,{children:`CmsDbQuery`}),` и `,c.jsx(n.code,{children:`CmsDbRelation`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbQuery`}),` формирует типизированные запросы SELECT, INSERT, UPDATE и DELETE с пагинацией, сортировкой, поиском и фильтрацией по системному статусу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbRelation`}),` упрощает работу со связями «многие ко многим» (например, пользователь–роль и роль–право).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-абстрактных-классов`,children:`Иерархия абстрактных классов`}),`
`,c.jsx(n.p,{children:`Менеджеры и сущности построены на модульных базовых классах:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Базовые классы и элементы`}),`: `,c.jsx(n.code,{children:`CmsDbAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbCodeAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbBasicInfoAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbUserRoleAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbUserPermissionAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Списки и фильтрация`}),`: `,c.jsx(n.code,{children:`CmsDbListAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListLimitAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListOrderAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListSearchAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListSelectAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListWhereAbstract`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`схема-и-вспомогательные-функции`,children:`Схема и вспомогательные функции`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Колонки схемы`}),`: `,c.jsx(n.code,{children:`getCmsBaseColumns`}),`, `,c.jsx(n.code,{children:`getCmsBasicInfoColumns`}),`, `,c.jsx(n.code,{children:`getCmsIdColumn`}),`, `,c.jsx(n.code,{children:`getCmsCodeColumn`}),`, `,c.jsx(n.code,{children:`getCmsNameColumn`}),`, `,c.jsx(n.code,{children:`getCmsDescriptionColumn`}),`, `,c.jsx(n.code,{children:`getCmsMetadataColumn`}),`, `,c.jsx(n.code,{children:`getCmsSystemStatusColumn`}),`, `,c.jsx(n.code,{children:`getCmsCreatedOriginColumn`}),`, `,c.jsx(n.code,{children:`getCmsTimestampColumns`}),`, `,c.jsx(n.code,{children:`getCmsCreatedAtColumn`}),`, `,c.jsx(n.code,{children:`getCmsUpdatedAtColumn`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Хелперы запросов`}),`: `,c.jsx(n.code,{children:`escapeCmsSearchPattern`}),`, `,c.jsx(n.code,{children:`toIds`}),`, `,c.jsx(n.code,{children:`toCodes`}),`, `,c.jsx(n.code,{children:`toColumnKey`}),`, `,c.jsx(n.code,{children:`toOrderBy`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};