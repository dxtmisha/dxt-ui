import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiList - Типовой список с пагинацией API`}),`
`,c.jsx(n.h1,{id:`executecmsapilist`,children:c.jsx(n.code,{children:`executeCmsApiList`})}),`
`,c.jsxs(n.p,{children:[`Выполняет типовой API-сценарий получения списка сущностей CMS внутри обёртки `,c.jsx(n.code,{children:`executeCmsApi()`}),`. Создаёт менеджер списка через `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, применяет `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),` и `,c.jsx(n.code,{children:`orderBy`}),`, пересчитывает смещение через `,c.jsx(n.code,{children:`setPage()`}),` только при `,c.jsx(n.code,{children:`options.page !== undefined`}),` (сохраняя явный `,c.jsx(n.code,{children:`offset`}),` в остальных случаях), при необходимости вызывает хук `,c.jsx(n.code,{children:`prepare(manager, options)`}),` и возвращает `,c.jsx(n.code,{children:`manager.toJSONList()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — фабрика, возвращающая новый экземпляр менеджера списка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions = {} as TOptions`}),` — необязательные параметры фильтрации, поиска, сортировки и пагинации:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — поисковый запрос без учёта регистра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — фильтр по системному статусу (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),` или `,c.jsx(n.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`page?: number`}),` — номер страницы, начиная с 1 (перезаписывает `,c.jsx(n.code,{children:`offset`}),`, если передан).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — максимальное количество записей на странице.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`offset?: number`}),` — количество пропускаемых записей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — SQL-выражение или список выражений сортировки `,c.jsx(n.code,{children:`ORDER BY`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — необязательный синхронный или асинхронный хук для донастройки специфичных фильтров перед сериализацией.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор менеджера использует глобальный `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TManager extends CmsDbListSystemStatusAbstract`}),` — класс менеджера списка с поддержкой `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),` и `,c.jsx(n.code,{children:`orderBy`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiListOptions = ExecuteCmsApiListOptions`}),` — интерфейс параметров, расширяющий `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — структура постраничного ответа `,c.jsx(n.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — размеченное объединение `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` (`,c.jsx(n.code,{children:`{ items, meta }`}),`) либо `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsCreatedOriginManager, CmsSystemStatus, executeCmsApiList } from '@dxtmisha/cms-api'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};