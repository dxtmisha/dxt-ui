import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiGetByCode - Получение записи по ID или коду`}),`
`,c.jsx(t.h1,{id:`executecmsapigetbycode`,children:c.jsx(t.code,{children:`executeCmsApiGetByCode`})}),`
`,c.jsxs(t.p,{children:[`Специализированная надстройка над `,c.jsx(t.code,{children:`executeCmsApiGet()`}),` для сущностей CMS, поддерживающих поиск по уникальному коду (`,c.jsx(t.code,{children:`loadByCode()`}),`). При наличии `,c.jsx(t.code,{children:`options.id !== undefined`}),` загружает запись по `,c.jsx(t.code,{children:`id`}),`, иначе при `,c.jsx(t.code,{children:`options.code !== undefined`}),` загружает запись через `,c.jsx(t.code,{children:`item.loadByCode(options.code, true)`}),` (выбрасывая `,c.jsx(t.code,{children:`invalidCode`}),`, если код пуст или содержит пробелы).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — фабрика, возвращающая экземпляр сущности с поддержкой `,c.jsx(t.code,{children:`loadByCode()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions`}),` — параметры поиска:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: number`}),` — идентификатор записи (имеет приоритет при передаче).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — уникальный код записи.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup: string`}),` — имя группы `,c.jsx(t.code,{children:`ErrorCenter`}),` для ошибки `,c.jsx(t.code,{children:`notFound`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор сущности использует глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbItemAbstract & { loadByCode(code: string, isError?: boolean): Promise<unknown> }`}),` — класс сущности с поддержкой `,c.jsx(t.code,{children:`loadByCode`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiGetByCodeOptions = ExecuteCmsApiGetByCodeOptions`}),` — интерфейс параметров поиска на базе `,c.jsx(t.code,{children:`{ id?: number; code?: string }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — тип сериализованной записи, возвращаемой методом `,c.jsx(t.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — размеченное объединение с найденной записью либо `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsRoleItem, executeCmsApiGetByCode } from '@dxtmisha/cms-api'

const byCode = await executeCmsApiGetByCode(
  database => new CmsRoleItem(undefined, database),
  { code: 'admin' },
  'cms-role'
)

if (byCode.status === 'success') {
  console.log(byCode.data.name, byCode.data.permissions)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};