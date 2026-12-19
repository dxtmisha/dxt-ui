import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsPermissionUpdate - Обновление права доступа CMS`}),`
`,c.jsx(n.h1,{id:`apicmspermissionupdate`,children:c.jsx(n.code,{children:`apiCmsPermissionUpdate`})}),`
`,c.jsxs(n.p,{children:[`Обновляет существующую запись права доступа CMS по `,c.jsx(n.code,{children:`id`}),` через `,c.jsx(n.code,{children:`CmsPermissionItem`}),` и `,c.jsx(n.code,{children:`executeCmsApiUpdate()`}),`, возвращая обновлённый снимок записи в стандартном ответе `,c.jsx(n.code,{children:`CmsApiResponse`}),`. Обеспечивает валидацию полей, проверку уникальности `,c.jsx(n.code,{children:`code`}),` и защиту системных прав доступа от изменения.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsPermissionUpdateOptions`}),` — данные для обновления целевой записи:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — уникальный идентификатор обновляемого права доступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — новый уникальный код права доступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — новое отображаемое название или ключ перевода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string | null`}),` — новое описание (`,c.jsx(n.code,{children:`null`}),` очищает значение).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — новый системный статус.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string | null`}),` — новый код источника создания (`,c.jsx(n.code,{children:`null`}),` очищает значение).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (если не указан, используется глобальный `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsDbCreatedOriginJson<CmsPermission>>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) с обновлённым снимком записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) при ошибках `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`notFound`}),`, защите системной записи, валидации или сбое БД.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsPermissionUpdate } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionUpdate({
  id: 24,
  name: 'Управление статьями',
  description: 'Обновлённое описание права доступа'
})

if (result.status === 'success') {
  console.log(result.data.name)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};