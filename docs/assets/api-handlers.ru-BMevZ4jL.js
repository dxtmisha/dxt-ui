import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/6. Обработчики API и ошибки`}),`
`,c.jsx(t.h1,{id:`обработчики-api-и-ошибки`,children:`Обработчики API и ошибки`}),`
`,c.jsxs(t.p,{children:[`Все точки API в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` возвращают единый формат ответа и используют централизованную обработку ошибок.`]}),`
`,c.jsxs(t.h2,{id:`стандартная-обёртка-ответа-executecmsapi`,children:[`Стандартная обёртка ответа (`,c.jsx(t.code,{children:`executeCmsApi`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`executeCmsApi`}),` безопасно выполняет синхронную или асинхронную функцию и возвращает `,c.jsx(t.code,{children:`CmsApiResponse<T>`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Успех`}),`: `,c.jsx(t.code,{children:`{ status: 'success', data }`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ошибка`}),`: `,c.jsx(t.code,{children:`{ status: 'error', code, message, retryAfterMs? }`}),` (преобразуется через `,c.jsx(t.code,{children:`toApiErrorResponse`}),`)`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { executeCmsApi } from '@dxtmisha/cms-api'

export async function getStatus() {
  return await executeCmsApi(async () => ({ ok: true }))
}
`})}),`
`,c.jsx(t.h2,{id:`общие-crud-обработчики`,children:`Общие CRUD-обработчики`}),`
`,c.jsxs(t.p,{children:[`Готовые обёртки из `,c.jsx(t.code,{children:`functions/api/common/`}),` избавляют от дублирования при создании новых маршрутов:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiList`}),` — списки с пагинацией, поиском и сортировкой`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiListCreatedOrigin`}),` — списки с фильтрацией по `,c.jsx(t.code,{children:`createdOriginId`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiGet`}),` / `,c.jsx(t.code,{children:`executeCmsApiGetByCode`}),` — получение записи по `,c.jsx(t.code,{children:`id`}),` или `,c.jsx(t.code,{children:`code`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiCreate`}),` — создание записи`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiUpdate`}),` — обновление записи`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiDelete`}),` — удаление записи`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`регистрация-ошибок-registercmserrorcauses`,children:[`Регистрация ошибок (`,c.jsx(t.code,{children:`registerCmsErrorCauses`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`registerCmsErrorCauses()`}),` регистрирует в `,c.jsx(t.code,{children:`ErrorCenter`}),` все группы ошибок CMS (`,c.jsx(t.code,{children:`auth`}),`, `,c.jsx(t.code,{children:`db`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`password`}),`, `,c.jsx(t.code,{children:`permission`}),`, `,c.jsx(t.code,{children:`role`}),`, `,c.jsx(t.code,{children:`storage`}),`, `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`verification`}),`, `,c.jsx(t.code,{children:`createdOrigin`}),`).`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};