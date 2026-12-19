import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsRoleGet - Получение роли по ID или коду`}),`
`,c.jsx(n.h1,{id:`apicmsroleget`,children:c.jsx(n.code,{children:`apiCmsRoleGet`})}),`
`,c.jsxs(n.p,{children:[`Загружает одну запись роли CMS по `,c.jsx(n.code,{children:`id`}),` или `,c.jsx(n.code,{children:`code`}),` через `,c.jsx(n.code,{children:`CmsRoleItem`}),` и `,c.jsx(n.code,{children:`executeCmsApiGetByCode()`}),`, оборачивая результат в стандартный ответ `,c.jsx(n.code,{children:`CmsApiResponse`}),`. Если ни `,c.jsx(n.code,{children:`id`}),`, ни `,c.jsx(n.code,{children:`code`}),` невалидны или запись не найдена, возвращает типизированный `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` из группы ошибок `,c.jsx(n.code,{children:`CMS_ROLE_ERROR_GROUP`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsRoleGetOptions`}),` — критерии поиска (укажите `,c.jsx(n.code,{children:`id`}),` или `,c.jsx(n.code,{children:`code`}),`):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: number`}),` — уникальный идентификатор роли (имеет приоритет при указании).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — уникальный код роли (используется, если `,c.jsx(n.code,{children:`id`}),` не передан).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (если не указан, используется глобальный `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsRoleJson>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsRoleJson>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) с найденной ролью.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) при ошибках `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`invalidCode`}),` или `,c.jsx(n.code,{children:`notFound`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsRoleGet } from '@dxtmisha/cms-api'

const role = await apiCmsRoleGet({
  code: 'editor'
})

if (role.status === 'success') {
  console.log(role.data.id, role.data.name)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};