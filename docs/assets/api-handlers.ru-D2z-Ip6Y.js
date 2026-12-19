import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/6. Обработчики API и ошибки`}),`
`,c.jsx(n.h1,{id:`обработчики-api-и-ошибки`,children:`Обработчики API и ошибки`}),`
`,c.jsxs(n.p,{children:[`Все точки API в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` возвращают единый формат ответа и используют централизованную обработку ошибок.`]}),`
`,c.jsxs(n.h2,{id:`стандартная-обёртка-ответа-executecmsapi`,children:[`Стандартная обёртка ответа (`,c.jsx(n.code,{children:`executeCmsApi`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`executeCmsApi`}),` безопасно выполняет синхронную или асинхронную функцию и возвращает `,c.jsx(n.code,{children:`CmsApiResponse<T>`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Успех`}),`: `,c.jsx(n.code,{children:`{ status: 'success', data }`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ошибка`}),`: `,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),` (преобразуется через `,c.jsx(n.code,{children:`toApiErrorResponse`}),`)`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { executeCmsApi } from '@dxtmisha/cms-api'

export async function getStatus() {
  return await executeCmsApi(async () => ({ ok: true }))
}
`})}),`
`,c.jsx(n.h2,{id:`общие-crud-обработчики`,children:`Общие CRUD-обработчики`}),`
`,c.jsxs(n.p,{children:[`Готовые обёртки из `,c.jsx(n.code,{children:`functions/api/common/`}),` избавляют от дублирования при создании новых маршрутов:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiList`}),` — списки с пагинацией, поиском и сортировкой`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiListCreatedOrigin`}),` — списки с фильтрацией по `,c.jsx(n.code,{children:`createdOriginId`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiGet`}),` / `,c.jsx(n.code,{children:`executeCmsApiGetByCode`}),` — получение записи по `,c.jsx(n.code,{children:`id`}),` или `,c.jsx(n.code,{children:`code`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiCreate`}),` — создание записи`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiUpdate`}),` — обновление записи`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiDelete`}),` — удаление записи`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`регистрация-ошибок-registercmserrorcauses`,children:[`Регистрация ошибок (`,c.jsx(n.code,{children:`registerCmsErrorCauses`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`registerCmsErrorCauses()`}),` регистрирует в `,c.jsx(n.code,{children:`ErrorCenter`}),` все группы ошибок CMS (`,c.jsx(n.code,{children:`auth`}),`, `,c.jsx(n.code,{children:`db`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`password`}),`, `,c.jsx(n.code,{children:`permission`}),`, `,c.jsx(n.code,{children:`role`}),`, `,c.jsx(n.code,{children:`storage`}),`, `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`verification`}),`, `,c.jsx(n.code,{children:`createdOrigin`}),`).`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};