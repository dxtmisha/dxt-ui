import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsPermissionCreate - Создание права доступа CMS`}),`
`,c.jsx(n.h1,{id:`apicmspermissioncreate`,children:c.jsx(n.code,{children:`apiCmsPermissionCreate`})}),`
`,c.jsxs(n.p,{children:[`Проверяет входные данные и создаёт новую запись права доступа CMS через `,c.jsx(n.code,{children:`CmsPermissionItem`}),`, оборачивая результат в стандартный ответ `,c.jsx(n.code,{children:`CmsApiResponse`}),` через `,c.jsx(n.code,{children:`executeCmsApiCreate()`}),`. Ошибки валидации, дубликат `,c.jsx(n.code,{children:`code`}),` и сбои БД автоматически преобразуются в `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsPermissionCreateOptions`}),` — данные для создания записи права доступа:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — уникальный код права доступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — отображаемое название или ключ перевода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string | null`}),` — необязательное описание.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — необязательный системный статус (по умолчанию `,c.jsx(n.code,{children:`'active'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string | null`}),` — необязательный код источника создания (`,c.jsx(n.code,{children:`created_origin`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (если не указан, используется глобальный `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsDbCreatedOriginJson<CmsPermission>>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) с созданной записью права доступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) при ошибке валидации или записи в БД.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsPermissionCreate } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionCreate({
  code: 'posts:publish',
  name: 'Публикация постов',
  description: 'Разрешает публикацию статей',
  createdOrigin: 'admin'
})

if (result.status === 'success') {
  console.log(result.data.id, result.data.code)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};