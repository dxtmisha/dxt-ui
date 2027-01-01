import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiGet - Типовое получение записи API`}),`
`,c.jsx(t.h1,{id:`executecmsapiget`,children:c.jsx(t.code,{children:`executeCmsApiGet`})}),`
`,c.jsxs(t.p,{children:[`Выполняет типовой API-сценарий получения одной записи сущности CMS внутри обёртки `,c.jsx(t.code,{children:`executeCmsApi()`}),`. Создаёт экземпляр элемента через `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, запускает обработчик загрузки `,c.jsx(t.code,{children:`load(item, options)`}),` (по умолчанию загружающий запись по `,c.jsx(t.code,{children:`options.id`}),`, если он задан), сериализует результат через `,c.jsx(t.code,{children:`toJSON()`}),` и выбрасывает `,c.jsx(t.code,{children:`errorGroup:notFound`}),` с `,c.jsx(t.code,{children:`details: options`}),`, если запись не найдена.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — фабрика, возвращающая новый экземпляр сущности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions`}),` — параметры поиска (`,c.jsx(t.code,{children:`id?: number`}),` и необязательные поля конкретной сущности).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup: string`}),` — имя группы `,c.jsx(t.code,{children:`ErrorCenter`}),` для ошибки `,c.jsx(t.code,{children:`notFound`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`load?: (item: TItem, options: TOptions) => Promise<void> | void`}),` — необязательный обработчик загрузки записи вместо стандартного поиска только по `,c.jsx(t.code,{children:`id`}),` (`,c.jsx(t.code,{children:`if (data?.id !== undefined) await item.load(data.id)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор сущности использует глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbItemAbstract`}),` — класс элемента сущности, наследующий `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiGetOptions = ExecuteCmsApiGetOptions`}),` — тип параметров поиска на базе `,c.jsx(t.code,{children:`{ id?: number }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — тип сериализованной записи, возвращаемой методом `,c.jsx(t.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — размеченное объединение `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` с найденной записью либо `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`notFound`}),`, `,c.jsx(t.code,{children:`invalidId`}),` и т.д.).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUserItem, executeCmsApiGet } from '@dxtmisha/cms-api'

const result = await executeCmsApiGet(
  database => new CmsUserItem(undefined, database),
  { id: 7 },
  'cms-user'
)

if (result.status === 'success') {
  console.log(result.data.email)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};