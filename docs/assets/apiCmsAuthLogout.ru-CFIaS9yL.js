import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthLogout - Выход из текущей сессии`}),`
`,c.jsx(t.h1,{id:`apicmsauthlogout`,children:c.jsx(t.code,{children:`apiCmsAuthLogout`})}),`
`,c.jsxs(t.p,{children:[`Отзывает текущую серверную сессию пользователя, найденную через `,c.jsx(t.code,{children:`CookieStorage`}),` (или по явному параметру `,c.jsx(t.code,{children:`token`}),`), очищает cookie сессии (`,c.jsx(t.code,{children:`Max-Age=-1`}),`) и возвращает стандартный ответ `,c.jsx(t.code,{children:`CmsApiResponse`}),`. Если активной сессии нет или она уже отозвана, cookie всё равно очищается и возвращается `,c.jsx(t.code,{children:`{ revoked: false }`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — необязательные настройки разрешения сессии:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token?: string | null`}),` — необязательный явный непрозрачный токен сессии (имеет приоритет над `,c.jsx(t.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skipTouch?: boolean`}),` — необязательный флаг (при выходе не используется).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutData>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`), где `,c.jsx(t.code,{children:`data.revoked`}),` равен `,c.jsx(t.code,{children:`true`}),`, если активная сессия была отозвана, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) при непредвиденной ошибке базы данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthLogout } from '@dxtmisha/cms-api'

const result = await apiCmsAuthLogout()

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};