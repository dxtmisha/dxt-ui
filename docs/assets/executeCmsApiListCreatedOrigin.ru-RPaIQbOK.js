import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiListCreatedOrigin - Список с фильтром по createdOrigin`}),`
`,c.jsx(n.h1,{id:`executecmsapilistcreatedorigin`,children:c.jsx(n.code,{children:`executeCmsApiListCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Специализированная надстройка над `,c.jsx(n.code,{children:`executeCmsApiList()`}),` для менеджеров списков CMS с поддержкой `,c.jsx(n.code,{children:`setCreatedOrigin()`}),` (`,c.jsx(n.code,{children:`CmsPermissionManager`}),`, `,c.jsx(n.code,{children:`CmsRoleManager`}),`, `,c.jsx(n.code,{children:`CmsUserManager`}),`). Автоматически передаёт `,c.jsx(n.code,{children:`options.createdOrigin`}),` в `,c.jsx(n.code,{children:`manager.setCreatedOrigin()`}),` перед вызовом необязательного хука `,c.jsx(n.code,{children:`prepare(manager, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — фабрика, возвращающая менеджер списка с поддержкой `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions = {} as TOptions`}),` — необязательные параметры запроса списка на базе `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string`}),` — фильтр по коду источника создания (пробельные или некорректные значения сбрасывают фильтр).`]}),`
`,c.jsxs(n.li,{children:[`Также поддерживаются стандартные поля `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`page`}),`, `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),` и `,c.jsx(n.code,{children:`orderBy`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — необязательный синхронный или асинхронный хук, вызываемый после `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор менеджера использует глобальный `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TManager extends CmsDbListSystemStatusAbstract & { setCreatedOrigin(createdOrigin?: string): TManager }`}),` — класс менеджера списка с поддержкой `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiListCreatedOriginOptions = ExecuteCmsApiListCreatedOriginOptions`}),` — интерфейс параметров списка, расширяющий `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),` полем `,c.jsx(n.code,{children:`createdOrigin?: string`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — структура постраничного ответа `,c.jsx(n.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — размеченное объединение `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` либо `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionManager, executeCmsApiListCreatedOrigin } from '@dxtmisha/cms-api'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};