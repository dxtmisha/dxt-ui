import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthLogoutAll - Выход со всех устройств`}),`
`,c.jsx(n.h1,{id:`apicmsauthlogoutall`,children:c.jsx(n.code,{children:`apiCmsAuthLogoutAll`})}),`
`,c.jsxs(n.p,{children:[`Аутентифицирует пользователя (с `,c.jsx(n.code,{children:`skipTouch: true`}),`) и отзывает все его активные сессии через `,c.jsx(n.code,{children:`CmsAuth.logoutAll()`}),`. Если `,c.jsx(n.code,{children:`keepCurrent`}),` равен `,c.jsx(n.code,{children:`true`}),`, текущая сессия и её cookie сохраняются, а остальные устройства отключаются; иначе отзываются все сессии и очищается cookie.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsAuthLogoutAllOptions = {}`}),` — настройки разрешения сессии и флаг сохранения текущей:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keepCurrent?: boolean`}),` — оставить ли текущую сессию активной (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token?: string | null`}),` — необязательный явный токен сессии (имеет приоритет над `,c.jsx(n.code,{children:`CookieStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skipTouch?: boolean`}),` — принудительно устанавливается в `,c.jsx(n.code,{children:`true`}),` перед отзывом.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — необязательные переопределения конфигурации `,c.jsx(n.code,{children:`CmsAuth`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<ApiCmsAuthLogoutAllData>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<ApiCmsAuthLogoutAllData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) со счётчиком `,c.jsx(n.code,{children:`revokedCount: number`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) с кодом `,c.jsx(n.code,{children:`unauthorized`}),`, если пользователь не аутентифицирован, или при ошибке БД.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthLogoutAll } from '@dxtmisha/cms-api'

// Выйти со всех остальных устройств, оставив текущий браузер в системе
const result = await apiCmsAuthLogoutAll({ keepCurrent: true })

if (result.status === 'success') {
  console.log(result.data.revokedCount)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};