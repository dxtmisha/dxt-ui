import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiListCreatedOrigin - Список с фильтром по createdOrigin`}),`
`,c.jsx(t.h1,{id:`executecmsapilistcreatedorigin`,children:c.jsx(t.code,{children:`executeCmsApiListCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Специализированная надстройка над `,c.jsx(t.code,{children:`executeCmsApiList()`}),` для менеджеров списков CMS с поддержкой `,c.jsx(t.code,{children:`setCreatedOrigin()`}),` (`,c.jsx(t.code,{children:`CmsPermissionManager`}),`, `,c.jsx(t.code,{children:`CmsRoleManager`}),`, `,c.jsx(t.code,{children:`CmsUserManager`}),`). Автоматически передаёт `,c.jsx(t.code,{children:`options.createdOrigin`}),` в `,c.jsx(t.code,{children:`manager.setCreatedOrigin()`}),` перед вызовом необязательного хука `,c.jsx(t.code,{children:`prepare(manager, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — фабрика, возвращающая менеджер списка с поддержкой `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions = {} as TOptions`}),` — необязательные параметры запроса списка на базе `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string`}),` — фильтр по коду источника создания (пробельные или некорректные значения сбрасывают фильтр).`]}),`
`,c.jsxs(t.li,{children:[`Также поддерживаются стандартные поля `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`page`}),`, `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),` и `,c.jsx(t.code,{children:`orderBy`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — необязательный синхронный или асинхронный хук, вызываемый после `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор менеджера использует глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TManager extends CmsDbListSystemStatusAbstract & { setCreatedOrigin(createdOrigin?: string): TManager }`}),` — класс менеджера списка с поддержкой `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiListCreatedOriginOptions = ExecuteCmsApiListCreatedOriginOptions`}),` — интерфейс параметров списка, расширяющий `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),` полем `,c.jsx(t.code,{children:`createdOrigin?: string`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — структура постраничного ответа `,c.jsx(t.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — размеченное объединение `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` либо `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionManager, executeCmsApiListCreatedOrigin } from '@dxtmisha/cms-api'

const result = await executeCmsApiListCreatedOrigin(
  database => new CmsPermissionManager(database),
  {
    createdOrigin: 'system',
    page: 1,
    limit: 20
  }
)

if (result.status === 'success') {
  console.log(result.data.items)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};