import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthSessionList - Список активных сессий`}),`
`,c.jsx(n.h1,{id:`apicmsauthsessionlist`,children:c.jsx(n.code,{children:`apiCmsAuthSessionList`})}),`
`,c.jsxs(n.p,{children:[`Аутентифицирует пользователя через `,c.jsx(n.code,{children:`CmsAuth.authenticate()`}),` и возвращает список всех его активных (неотозванных и неистёкших) публичных сессий через `,c.jsx(n.code,{children:`CmsAuth.getActiveSessions()`}),`. Каждая запись не содержит `,c.jsx(n.code,{children:`tokenHash`}),`, а текущая сессия пользователя помечается флагом `,c.jsx(n.code,{children:`isCurrent: true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — необязательные настройки разрешения и продления сессии:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — необязательный явный токен сессии (имеет приоритет над `,c.jsx(n.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — пропустить ли скользящее продление сессии при этом запросе (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — необязательные переопределения конфигурации `,c.jsx(n.code,{children:`CmsAuth`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsSessionPublicItem[]>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsSessionPublicItem[]>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) со списком активных публичных сессий и полем `,c.jsx(n.code,{children:`isCurrent: boolean`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) с кодом `,c.jsx(n.code,{children:`unauthorized`}),`, если пользователь не аутентифицирован.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthSessionList } from '@dxtmisha/cms-api'

const result = await apiCmsAuthSessionList()

if (result.status === 'success') {
  console.log(result.data.map(item => ({ id: item.id, isCurrent: item.isCurrent })))
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};