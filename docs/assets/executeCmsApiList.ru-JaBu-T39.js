import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiList - Типовой список с пагинацией API`}),`
`,c.jsx(t.h1,{id:`executecmsapilist`,children:c.jsx(t.code,{children:`executeCmsApiList`})}),`
`,c.jsxs(t.p,{children:[`Выполняет типовой API-сценарий получения списка сущностей CMS внутри обёртки `,c.jsx(t.code,{children:`executeCmsApi()`}),`. Создаёт менеджер списка через `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, применяет `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),` и `,c.jsx(t.code,{children:`orderBy`}),`, пересчитывает смещение через `,c.jsx(t.code,{children:`setPage()`}),` только при `,c.jsx(t.code,{children:`options.page !== undefined`}),` (сохраняя явный `,c.jsx(t.code,{children:`offset`}),` в остальных случаях), при необходимости вызывает хук `,c.jsx(t.code,{children:`prepare(manager, options)`}),` и возвращает `,c.jsx(t.code,{children:`manager.toJSONList()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — фабрика, возвращающая новый экземпляр менеджера списка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions = {} as TOptions`}),` — необязательные параметры фильтрации, поиска, сортировки и пагинации:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — поисковый запрос без учёта регистра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — фильтр по системному статусу (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),` или `,c.jsx(t.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`page?: number`}),` — номер страницы, начиная с 1 (перезаписывает `,c.jsx(t.code,{children:`offset`}),`, если передан).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — максимальное количество записей на странице.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`offset?: number`}),` — количество пропускаемых записей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — SQL-выражение или список выражений сортировки `,c.jsx(t.code,{children:`ORDER BY`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — необязательный синхронный или асинхронный хук для донастройки специфичных фильтров перед сериализацией.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор менеджера использует глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TManager extends CmsDbListSystemStatusAbstract`}),` — класс менеджера списка с поддержкой `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),` и `,c.jsx(t.code,{children:`orderBy`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiListOptions = ExecuteCmsApiListOptions`}),` — интерфейс параметров, расширяющий `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — структура постраничного ответа `,c.jsx(t.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — размеченное объединение `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` (`,c.jsx(t.code,{children:`{ items, meta }`}),`) либо `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsCreatedOriginManager, CmsSystemStatus, executeCmsApiList } from '@dxtmisha/cms-api'

const result = await executeCmsApiList(
  database => new CmsCreatedOriginManager(database),
  {
    search: 'admin',
    systemStatus: CmsSystemStatus.active,
    page: 1,
    limit: 20
  }
)

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta.total)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};