import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiCreate - Типовое создание записи API`}),`
`,c.jsx(n.h1,{id:`executecmsapicreate`,children:c.jsx(n.code,{children:`executeCmsApiCreate`})}),`
`,c.jsxs(n.p,{children:[`Выполняет типовой API-сценарий создания записи сущности CMS внутри обёртки `,c.jsx(n.code,{children:`executeCmsApi()`}),`. Создаёт экземпляр элемента через фабрику `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, применяет поля `,c.jsx(n.code,{children:`options`}),` с помощью `,c.jsx(n.code,{children:`setData()`}),`, сохраняет запись через `,c.jsx(n.code,{children:`create()`}),` и возвращает сериализованный снимок `,c.jsx(n.code,{children:`toJSON()`}),`. Ошибки валидации, отсутствующие обязательные колонки и сбои БД автоматически преобразуются в `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — фабрика, возвращающая новый экземпляр сущности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions`}),` — данные создаваемой записи для передачи в `,c.jsx(n.code,{children:`item.setData()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (если не указан, конструктор сущности использует глобальный `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbItemAbstract`}),` — класс элемента сущности, наследующий `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends object = object`}),` — тип входных данных, передаваемых в `,c.jsx(n.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — тип сериализованной записи, возвращаемой методом `,c.jsx(n.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) со снимком созданной записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) при ошибке валидации или записи в БД.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiCreate } from '@dxtmisha/cms-api'

const result = await executeCmsApiCreate(
  database => new CmsPermissionItem(undefined, database),
  {
    code: 'posts:publish',
    name: 'Публикация постов',
    description: 'Разрешает публикацию статей'
  }
)

if (result.status === 'success') {
  console.log(result.data.id, result.data.code)
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};