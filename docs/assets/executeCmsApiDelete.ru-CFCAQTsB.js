import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiDelete - Типовое мягкое удаление записи API`}),`
`,c.jsx(t.h1,{id:`executecmsapidelete`,children:c.jsx(t.code,{children:`executeCmsApiDelete`})}),`
`,c.jsxs(t.p,{children:[`Выполняет типовой API-сценарий мягкого удаления записи сущности CMS внутри обёртки `,c.jsx(t.code,{children:`executeCmsApi()`}),`. Создаёт экземпляр элемента через `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, загружает запись с помощью `,c.jsx(t.code,{children:`item.load(options?.id)`}),`, переводит её статус в удалённый через `,c.jsx(t.code,{children:`.softDelete()`}),` и сохраняет изменение вызовом `,c.jsx(t.code,{children:`.update()`}),`. Проверки `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`notFound`}),` и защита системных записей (`,c.jsx(t.code,{children:`isSystem()`}),`) выполняются автоматически методами доменного класса.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — фабрика, возвращающая новый экземпляр сущности с поддержкой мягкого удаления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ExecuteCmsApiDeleteOptions`}),` — параметры с идентификатором записи:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — положительный целочисленный идентификатор записи.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор сущности использует глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbSystemStatusAbstract`}),` — класс элемента сущности, поддерживающий `,c.jsx(t.code,{children:`load()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),` и `,c.jsx(t.code,{children:`update()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<void>>`}),` — размеченное объединение `,c.jsx(t.code,{children:`{ status: 'success', data: undefined }`}),` при успехе либо `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` при ошибке.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiDelete } from '@dxtmisha/cms-api'

const result = await executeCmsApiDelete(
  database => new CmsPermissionItem(undefined, database),
  { id: 8 }
)

if (result.status === 'error') {
  console.error(result.code, result.message)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};