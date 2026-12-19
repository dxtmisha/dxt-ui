import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsPermissionList - Список прав доступа CMS`}),`
`,c.jsx(n.h1,{id:`apicmspermissionlist`,children:c.jsx(n.code,{children:`apiCmsPermissionList`})}),`
`,c.jsxs(n.p,{children:[`Возвращает отфильтрованный, отсортированный и постраничный список прав доступа CMS через `,c.jsx(n.code,{children:`CmsPermissionManager`}),` и `,c.jsx(n.code,{children:`executeCmsApiListCreatedOrigin()`}),`, оборачивая результат в стандартный ответ `,c.jsx(n.code,{children:`CmsApiResponse`}),`. Поддерживает фильтрацию по `,c.jsx(n.code,{children:`createdOrigin`}),`, текстовый поиск, системный статус, пользовательскую SQL-сортировку и пагинацию без мутации переданных опций.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsPermissionListOptions = {}`}),` — необязательные параметры фильтрации, поиска, сортировки и пагинации, расширяющие `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string`}),` — фильтр по коду источника создания (`,c.jsx(n.code,{children:`created_origin`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — текстовый поиск по `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`name`}),` и `,c.jsx(n.code,{children:`description`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — фильтр по системному статусу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`page?: number`}),` — номер страницы (начиная с `,c.jsx(n.code,{children:`1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — максимальное количество записей на странице.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`offset?: number`}),` — количество пропускаемых записей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — SQL-выражение сортировки `,c.jsx(n.code,{children:`ORDER BY`}),` или список выражений.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (если не указан, используется глобальный `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data: { items, meta } }`}),`) со списком прав доступа и метаданными пагинации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) при ошибке запроса или валидации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsPermissionList } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionList({
  createdOrigin: 'system',
  search: 'posts',
  page: 1,
  limit: 20
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta.total)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};