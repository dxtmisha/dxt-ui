import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiUpdate - Типовое обновление записи API`}),`
`,c.jsx(t.h1,{id:`executecmsapiupdate`,children:c.jsx(t.code,{children:`executeCmsApiUpdate`})}),`
`,c.jsxs(t.p,{children:[`Выполняет типовой API-сценарий обновления записи сущности CMS внутри обёртки `,c.jsx(t.code,{children:`executeCmsApi()`}),`. Создаёт экземпляр элемента через `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, загружает запись по `,c.jsx(t.code,{children:`options.id`}),` методом `,c.jsx(t.code,{children:`item.load()`}),`, применяет частичные изменения через `,c.jsx(t.code,{children:`.setData(options).update()`}),` и возвращает обновлённый снимок `,c.jsx(t.code,{children:`toJSON()`}),`. Некорректные ID (`,c.jsx(t.code,{children:`invalidId`}),`), отсутствие записи (`,c.jsx(t.code,{children:`notFound`}),`), защита системных записей (`,c.jsx(t.code,{children:`isSystem()`}),`) и ошибки валидации колонок автоматически преобразуются в `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — фабрика, возвращающая новый экземпляр сущности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions`}),` — данные для обновления, включая идентификатор записи:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — положительный целочисленный идентификатор записи.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор сущности использует глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbItemAbstract`}),` — класс элемента сущности, наследующий `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiUpdateOptions = ExecuteCmsApiUpdateOptions`}),` — интерфейс параметров обновления с обязательным `,c.jsx(t.code,{children:`{ id: number }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — тип сериализованной записи, возвращаемой методом `,c.jsx(t.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — размеченное объединение `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` с обновлённой записью либо `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` при ошибке.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiUpdate } from '@dxtmisha/cms-api'

const result = await executeCmsApiUpdate(
  database => new CmsPermissionItem(undefined, database),
  {
    id: 5,
    name: 'Новое название'
  }
)

if (result.status === 'success') {
  console.log(result.data.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};