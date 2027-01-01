import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthMe - Текущий аутентифицированный пользователь`}),`
`,c.jsx(t.h1,{id:`apicmsauthme`,children:c.jsx(t.code,{children:`apiCmsAuthMe`})}),`
`,c.jsxs(t.p,{children:[`Разрешает и проверяет текущего аутентифицированного пользователя Admin UI и активную сессию из `,c.jsx(t.code,{children:`CookieStorage`}),` (или по явному параметру `,c.jsx(t.code,{children:`token`}),`) через `,c.jsx(t.code,{children:`CmsAuth.authenticate()`}),`, при необходимости продлевает скользящую сессию и возвращает стандартный `,c.jsx(t.code,{children:`CmsApiResponse`}),`. Отсутствующая, истёкшая или отозванная сессия, а также неактивная учётная запись возвращают `,c.jsx(t.code,{children:`{ status: 'error', code: 'unauthorized' }`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — необязательные настройки разрешения и продления сессии:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — необязательный явный токен сессии (имеет приоритет над `,c.jsx(t.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — пропустить ли скользящее продление сессии при этом запросе (по умолчанию `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsAuthSessionData>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsAuthSessionData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) с `,c.jsx(t.code,{children:`user`}),` (`,c.jsx(t.code,{children:`CmsUserJson`}),` с ролями и без `,c.jsx(t.code,{children:`passwordHash`}),`) и `,c.jsx(t.code,{children:`session`}),` (`,c.jsx(t.code,{children:`CmsSessionPublic`}),` без `,c.jsx(t.code,{children:`tokenHash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) с кодом `,c.jsx(t.code,{children:`unauthorized`}),`, если пользователь не аутентифицирован.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthMe } from '@dxtmisha/cms-api'

const result = await apiCmsAuthMe()

if (result.status === 'success') {
  console.log(result.data.user.email, result.data.user.roles)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};