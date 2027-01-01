import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthSessionList - Список активных сессий`}),`
`,c.jsx(t.h1,{id:`apicmsauthsessionlist`,children:c.jsx(t.code,{children:`apiCmsAuthSessionList`})}),`
`,c.jsxs(t.p,{children:[`Аутентифицирует пользователя через `,c.jsx(t.code,{children:`CmsAuth.authenticate()`}),` и возвращает список всех его активных (неотозванных и неистёкших) публичных сессий через `,c.jsx(t.code,{children:`CmsAuth.getActiveSessions()`}),`. Каждая запись не содержит `,c.jsx(t.code,{children:`tokenHash`}),`, а текущая сессия пользователя помечается флагом `,c.jsx(t.code,{children:`isCurrent: true`}),`.`]}),`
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
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsSessionPublicItem[]>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsSessionPublicItem[]>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) со списком активных публичных сессий и полем `,c.jsx(t.code,{children:`isCurrent: boolean`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) с кодом `,c.jsx(t.code,{children:`unauthorized`}),`, если пользователь не аутентифицирован.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionList } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionList()

if (result.status === 'success') {
  console.log(result.data.map(item => ({ id: item.id, isCurrent: item.isCurrent })))
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};