import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthLogout - Выход из текущей сессии`}),`
`,c.jsx(n.h1,{id:`apicmsauthlogout`,children:c.jsx(n.code,{children:`apiCmsAuthLogout`})}),`
`,c.jsxs(n.p,{children:[`Отзывает текущую серверную сессию пользователя, найденную через `,c.jsx(n.code,{children:`CookieStorage`}),` (или по явному параметру `,c.jsx(n.code,{children:`token`}),`), очищает cookie сессии (`,c.jsx(n.code,{children:`Max-Age=-1`}),`) и возвращает стандартный ответ `,c.jsx(n.code,{children:`CmsApiResponse`}),`. Если активной сессии нет или она уже отозвана, cookie всё равно очищается и возвращается `,c.jsx(n.code,{children:`{ revoked: false }`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — необязательные настройки разрешения сессии:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — необязательный явный непрозрачный токен сессии (имеет приоритет над `,c.jsx(n.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — необязательный флаг (при выходе не используется).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — необязательные переопределения конфигурации `,c.jsx(n.code,{children:`CmsAuth`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutData>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`), где `,c.jsx(n.code,{children:`data.revoked`}),` равен `,c.jsx(n.code,{children:`true`}),`, если активная сессия была отозвана, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) при непредвиденной ошибке базы данных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthLogout } from '@dxtmisha/cms-api'

const result = await apiCmsAuthLogout()

if (result.status === 'success') {
  console.log(result.data.revoked)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};