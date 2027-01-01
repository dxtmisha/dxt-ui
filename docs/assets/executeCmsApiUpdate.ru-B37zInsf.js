import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiUpdate - Типовое обновление записи API`}),`
`,c.jsx(n.h1,{id:`executecmsapiupdate`,children:c.jsx(n.code,{children:`executeCmsApiUpdate`})}),`
`,c.jsxs(n.p,{children:[`Выполняет типовой API-сценарий обновления записи сущности CMS внутри обёртки `,c.jsx(n.code,{children:`executeCmsApi()`}),`. Создаёт экземпляр элемента через `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, загружает запись по `,c.jsx(n.code,{children:`options.id`}),` методом `,c.jsx(n.code,{children:`item.load()`}),`, применяет частичные изменения через `,c.jsx(n.code,{children:`.setData(options).update()`}),` и возвращает обновлённый снимок `,c.jsx(n.code,{children:`toJSON()`}),`. Некорректные ID (`,c.jsx(n.code,{children:`invalidId`}),`), отсутствие записи (`,c.jsx(n.code,{children:`notFound`}),`), защита системных записей (`,c.jsx(n.code,{children:`isSystem()`}),`) и ошибки валидации колонок автоматически преобразуются в `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — фабрика, возвращающая новый экземпляр сущности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions`}),` — данные для обновления, включая идентификатор записи:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — положительный целочисленный идентификатор записи.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор сущности использует глобальный `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbItemAbstract`}),` — класс элемента сущности, наследующий `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiUpdateOptions = ExecuteCmsApiUpdateOptions`}),` — интерфейс параметров обновления с обязательным `,c.jsx(n.code,{children:`{ id: number }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — тип сериализованной записи, возвращаемой методом `,c.jsx(n.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — размеченное объединение `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` с обновлённой записью либо `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` при ошибке.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiUpdate } from '@dxtmisha/cms-api'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};