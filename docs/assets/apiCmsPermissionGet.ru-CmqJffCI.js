import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsPermissionGet - Получение права доступа по ID или коду`}),`
`,c.jsx(t.h1,{id:`apicmspermissionget`,children:c.jsx(t.code,{children:`apiCmsPermissionGet`})}),`
`,c.jsxs(t.p,{children:[`Загружает одну запись права доступа CMS по `,c.jsx(t.code,{children:`id`}),` или `,c.jsx(t.code,{children:`code`}),` через `,c.jsx(t.code,{children:`CmsPermissionItem`}),` и `,c.jsx(t.code,{children:`executeCmsApiGetByCode()`}),`, оборачивая результат в стандартный ответ `,c.jsx(t.code,{children:`CmsApiResponse`}),`. Если ни `,c.jsx(t.code,{children:`id`}),`, ни `,c.jsx(t.code,{children:`code`}),` невалидны или запись не найдена, возвращает типизированный `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` из группы ошибок `,c.jsx(t.code,{children:`CMS_PERMISSION_ERROR_GROUP`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsPermissionGetOptions`}),` — критерии поиска (укажите `,c.jsx(t.code,{children:`id`}),` или `,c.jsx(t.code,{children:`code`}),`):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: number`}),` — уникальный идентификатор права доступа (имеет приоритет при указании).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — уникальный код права доступа (используется, если `,c.jsx(t.code,{children:`id`}),` не передан).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (если не указан, используется глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsDbCreatedOriginJson<CmsPermission>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) с найденным правом доступа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) при ошибках `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`invalidCode`}),` или `,c.jsx(t.code,{children:`notFound`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsPermissionGet } from '@dxtmisha/cms-api'

const permission = await apiCmsPermissionGet({
  code: 'posts:publish'
})

if (permission.status === 'success') {
  console.log(permission.data.id, permission.data.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};