import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthSessionRevoke - Отзыв конкретной сессии`}),`
`,c.jsx(t.h1,{id:`apicmsauthsessionrevoke`,children:c.jsx(t.code,{children:`apiCmsAuthSessionRevoke`})}),`
`,c.jsxs(t.p,{children:[`Аутентифицирует пользователя (с `,c.jsx(t.code,{children:`skipTouch: true`}),`) и отзывает конкретную принадлежащую ему сессию через `,c.jsx(t.code,{children:`CmsAuth.revokeSession()`}),`, проверяя права владельца для защиты от IDOR. Если пользователь отзывает собственную текущую сессию, cookie сессии автоматически очищается через `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsAuthSessionRevokeOptions`}),` — идентификатор целевой сессии и необязательные настройки разрешения:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionId: number`}),` — положительный целый идентификатор отзываемой сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — необязательный явный токен сессии (имеет приоритет над `,c.jsx(t.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — принудительно устанавливается в `,c.jsx(t.code,{children:`true`}),` перед отзывом.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<ApiCmsAuthSessionRevokeData>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<ApiCmsAuthSessionRevokeData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`), где `,c.jsx(t.code,{children:`data.revoked`}),` равен `,c.jsx(t.code,{children:`true`}),`, если сессия отозвана сейчас, или `,c.jsx(t.code,{children:`false`}),`, если была отозвана ранее.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) с кодами `,c.jsx(t.code,{children:`unauthorized`}),`, `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`notFound`}),` или `,c.jsx(t.code,{children:`forbidden`}),` (попытка отзыва чужой сессии).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionRevoke } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionRevoke({ sessionId: 56 })

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};