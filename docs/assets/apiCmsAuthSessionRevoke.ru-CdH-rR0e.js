import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthSessionRevoke - Отзыв конкретной сессии`}),`
`,c.jsx(n.h1,{id:`apicmsauthsessionrevoke`,children:c.jsx(n.code,{children:`apiCmsAuthSessionRevoke`})}),`
`,c.jsxs(n.p,{children:[`Аутентифицирует пользователя (с `,c.jsx(n.code,{children:`skipTouch: true`}),`) и отзывает конкретную принадлежащую ему сессию через `,c.jsx(n.code,{children:`CmsAuth.revokeSession()`}),`, проверяя права владельца для защиты от IDOR. Если пользователь отзывает собственную текущую сессию, cookie сессии автоматически очищается через `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsAuthSessionRevokeOptions`}),` — идентификатор целевой сессии и необязательные настройки разрешения:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionId: number`}),` — положительный целый идентификатор отзываемой сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — необязательный явный токен сессии (имеет приоритет над `,c.jsx(n.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — принудительно устанавливается в `,c.jsx(n.code,{children:`true`}),` перед отзывом.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — необязательные переопределения конфигурации `,c.jsx(n.code,{children:`CmsAuth`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<ApiCmsAuthSessionRevokeData>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<ApiCmsAuthSessionRevokeData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`), где `,c.jsx(n.code,{children:`data.revoked`}),` равен `,c.jsx(n.code,{children:`true`}),`, если сессия отозвана сейчас, или `,c.jsx(n.code,{children:`false`}),`, если была отозвана ранее.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) с кодами `,c.jsx(n.code,{children:`unauthorized`}),`, `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`notFound`}),` или `,c.jsx(n.code,{children:`forbidden`}),` (попытка отзыва чужой сессии).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionRevoke } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionRevoke({ sessionId: 56 })

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};