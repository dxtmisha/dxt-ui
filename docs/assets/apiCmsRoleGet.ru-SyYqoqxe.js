import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsRoleGet - Получение роли по ID или коду`}),`
`,c.jsx(t.h1,{id:`apicmsroleget`,children:c.jsx(t.code,{children:`apiCmsRoleGet`})}),`
`,c.jsxs(t.p,{children:[`Загружает одну запись роли CMS по `,c.jsx(t.code,{children:`id`}),` или `,c.jsx(t.code,{children:`code`}),` через `,c.jsx(t.code,{children:`CmsRoleItem`}),` и `,c.jsx(t.code,{children:`executeCmsApiGetByCode()`}),`, оборачивая результат в стандартный ответ `,c.jsx(t.code,{children:`CmsApiResponse`}),`. Если ни `,c.jsx(t.code,{children:`id`}),`, ни `,c.jsx(t.code,{children:`code`}),` невалидны или запись не найдена, возвращает типизированный `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` из группы ошибок `,c.jsx(t.code,{children:`CMS_ROLE_ERROR_GROUP`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsRoleGetOptions`}),` — критерии поиска (укажите `,c.jsx(t.code,{children:`id`}),` или `,c.jsx(t.code,{children:`code`}),`):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: number`}),` — уникальный идентификатор роли (имеет приоритет при указании).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — уникальный код роли (используется, если `,c.jsx(t.code,{children:`id`}),` не передан).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (если не указан, используется глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsRoleJson>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsRoleJson>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) с найденной ролью.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) при ошибках `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`invalidCode`}),` или `,c.jsx(t.code,{children:`notFound`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsRoleGet } from '@dxtmisha/cms-api'

const role = await apiCmsRoleGet({
  code: 'editor'
})

if (role.status === 'success') {
  console.log(role.data.id, role.data.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};