import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiDelete - Типовое мягкое удаление записи API`}),`
`,c.jsx(n.h1,{id:`executecmsapidelete`,children:c.jsx(n.code,{children:`executeCmsApiDelete`})}),`
`,c.jsxs(n.p,{children:[`Выполняет типовой API-сценарий мягкого удаления записи сущности CMS внутри обёртки `,c.jsx(n.code,{children:`executeCmsApi()`}),`. Создаёт экземпляр элемента через `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, загружает запись с помощью `,c.jsx(n.code,{children:`item.load(options?.id)`}),`, переводит её статус в удалённый через `,c.jsx(n.code,{children:`.softDelete()`}),` и сохраняет изменение вызовом `,c.jsx(n.code,{children:`.update()`}),`. Проверки `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`notFound`}),` и защита системных записей (`,c.jsx(n.code,{children:`isSystem()`}),`) выполняются автоматически методами доменного класса.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — фабрика, возвращающая новый экземпляр сущности с поддержкой мягкого удаления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ExecuteCmsApiDeleteOptions`}),` — параметры с идентификатором записи:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — положительный целочисленный идентификатор записи.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор сущности использует глобальный `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbSystemStatusAbstract`}),` — класс элемента сущности, поддерживающий `,c.jsx(n.code,{children:`load()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),` и `,c.jsx(n.code,{children:`update()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<void>>`}),` — размеченное объединение `,c.jsx(n.code,{children:`{ status: 'success', data: undefined }`}),` при успехе либо `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` при ошибке.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiDelete } from '@dxtmisha/cms-api'

const result = await executeCmsApiDelete(
  database => new CmsPermissionItem(undefined, database),
  { id: 8 }
)

if (result.status === 'error') {
  console.error(result.code, result.message)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};