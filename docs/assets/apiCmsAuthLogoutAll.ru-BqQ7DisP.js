import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthLogoutAll - Выход со всех устройств`}),`
`,c.jsx(t.h1,{id:`apicmsauthlogoutall`,children:c.jsx(t.code,{children:`apiCmsAuthLogoutAll`})}),`
`,c.jsxs(t.p,{children:[`Аутентифицирует пользователя (с `,c.jsx(t.code,{children:`skipTouch: true`}),`) и отзывает все его активные сессии через `,c.jsx(t.code,{children:`CmsAuth.logoutAll()`}),`. Если `,c.jsx(t.code,{children:`keepCurrent`}),` равен `,c.jsx(t.code,{children:`true`}),`, текущая сессия и её cookie сохраняются, а остальные устройства отключаются; иначе отзываются все сессии и очищается cookie.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsAuthLogoutAllOptions = {}`}),` — настройки разрешения сессии и флаг сохранения текущей:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keepCurrent?: boolean`}),` — оставить ли текущую сессию активной (по умолчанию `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — необязательный явный токен сессии (имеет приоритет над `,c.jsx(t.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — принудительно устанавливается в `,c.jsx(t.code,{children:`true`}),` перед отзывом.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutAllData>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutAllData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) со счётчиком `,c.jsx(t.code,{children:`revokedCount: number`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) с кодом `,c.jsx(t.code,{children:`unauthorized`}),`, если пользователь не аутентифицирован, или при ошибке БД.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthLogoutAll } from '@dxtmisha/cms-api'

// Выйти со всех остальных устройств, оставив текущий браузер в системе
const result = await apiCmsAuthLogoutAll({ keepCurrent: true })

if (result.status === 'success') {
  console.log(result.data.revokedCount)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};