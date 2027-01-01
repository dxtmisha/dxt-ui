import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsPermissionUpdate - Обновление права доступа CMS`}),`
`,c.jsx(t.h1,{id:`apicmspermissionupdate`,children:c.jsx(t.code,{children:`apiCmsPermissionUpdate`})}),`
`,c.jsxs(t.p,{children:[`Обновляет существующую запись права доступа CMS по `,c.jsx(t.code,{children:`id`}),` через `,c.jsx(t.code,{children:`CmsPermissionItem`}),` и `,c.jsx(t.code,{children:`executeCmsApiUpdate()`}),`, возвращая обновлённый снимок записи в стандартном ответе `,c.jsx(t.code,{children:`CmsApiResponse`}),`. Обеспечивает валидацию полей, проверку уникальности `,c.jsx(t.code,{children:`code`}),` и защиту системных прав доступа от изменения.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsPermissionUpdateOptions`}),` — данные для обновления целевой записи:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — уникальный идентификатор обновляемого права доступа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — новый уникальный код права доступа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — новое отображаемое название или ключ перевода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: string | null`}),` — новое описание (`,c.jsx(t.code,{children:`null`}),` очищает значение).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — новый системный статус.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string | null`}),` — новый код источника создания (`,c.jsx(t.code,{children:`null`}),` очищает значение).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (если не указан, используется глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsDbCreatedOriginJson<CmsPermission>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) с обновлённым снимком записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) при ошибках `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`notFound`}),`, защите системной записи, валидации или сбое БД.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsPermissionUpdate } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionUpdate({
  id: 24,
  name: 'Управление статьями',
  description: 'Обновлённое описание права доступа'
})

if (result.status === 'success') {
  console.log(result.data.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};