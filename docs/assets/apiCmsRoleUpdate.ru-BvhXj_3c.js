import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsRoleUpdate - Обновление роли CMS`}),`
`,c.jsx(t.h1,{id:`apicmsroleupdate`,children:c.jsx(t.code,{children:`apiCmsRoleUpdate`})}),`
`,c.jsxs(t.p,{children:[`Обновляет существующую запись роли CMS по `,c.jsx(t.code,{children:`id`}),` через `,c.jsx(t.code,{children:`CmsRoleItem`}),` и `,c.jsx(t.code,{children:`executeCmsApiUpdate()`}),`, возвращая обновлённый снимок записи в стандартном ответе `,c.jsx(t.code,{children:`CmsApiResponse`}),`. Обеспечивает валидацию полей, проверку уникальности `,c.jsx(t.code,{children:`code`}),` и защиту системных ролей от изменения.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsRoleUpdateOptions`}),` — данные для обновления целевой записи:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — уникальный идентификатор обновляемой роли.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — новый уникальный код роли.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — новое отображаемое название или ключ перевода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: string | null`}),` — новое описание (`,c.jsx(t.code,{children:`null`}),` очищает значение).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — новый системный статус.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string | null`}),` — новый код источника создания (`,c.jsx(t.code,{children:`null`}),` очищает значение).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (если не указан, используется глобальный `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsRoleJson>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsRoleJson>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) с обновлённым снимком записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) при ошибках `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`notFound`}),`, защите системной записи, валидации или сбое БД.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsRoleUpdate } from '@dxtmisha/cms-api'

const result = await apiCmsRoleUpdate({
  id: 8,
  name: 'Старший редактор',
  description: 'Обновлённое описание роли'
})

if (result.status === 'success') {
  console.log(result.data.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};