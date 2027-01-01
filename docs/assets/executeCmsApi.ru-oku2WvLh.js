import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApi - Универсальная обёртка обработчика API`}),`
`,c.jsx(t.h1,{id:`executecmsapi`,children:c.jsx(t.code,{children:`executeCmsApi`})}),`
`,c.jsxs(t.p,{children:[`Безопасно выполняет синхронную или асинхронную функцию, `,c.jsx(t.code,{children:`Promise`}),` либо прямое значение через `,c.jsx(t.code,{children:`executePromise()`}),` и оборачивает успешный результат в стандартную структуру `,c.jsx(t.code,{children:`{ status: 'success', data }`}),` (`,c.jsx(t.code,{children:`CmsApiSuccessResponse`}),`). При выбросе исключения преобразует его через `,c.jsx(t.code,{children:`toApiErrorResponse()`}),` в `,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),` (`,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`) и однократно регистрирует неожиданные ошибки (не `,c.jsx(t.code,{children:`ErrorCenterError`}),`) в `,c.jsx(t.code,{children:`ErrorCenter.on()`}),` под группой `,c.jsx(t.code,{children:`'api'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (() => PromiseLike<T> | T) | PromiseLike<T> | T`}),` — выполняемая функция, `,c.jsx(t.code,{children:`Promise`}),` или значение.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T = unknown`}),` — возвращаемый тип колбэка или тип внутри `,c.jsx(t.code,{children:`PromiseLike`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<Awaited<T>>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<Awaited<T>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) при успешном выполнении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) при перехвате ошибки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsRoleManager, executeCmsApi } from '@dxtmisha/cms-api'

const result = await executeCmsApi(async () => {
  const manager = new CmsRoleManager().setPage(1, 20)
  return await manager.toJSONList()
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta)
} else {
  console.error(result.code, result.message)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};