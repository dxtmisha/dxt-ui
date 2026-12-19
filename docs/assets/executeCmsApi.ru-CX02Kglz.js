import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApi - Универсальная обёртка обработчика API`}),`
`,c.jsx(n.h1,{id:`executecmsapi`,children:c.jsx(n.code,{children:`executeCmsApi`})}),`
`,c.jsxs(n.p,{children:[`Безопасно выполняет синхронную или асинхронную функцию, `,c.jsx(n.code,{children:`Promise`}),` либо прямое значение через `,c.jsx(n.code,{children:`executePromise()`}),` и оборачивает успешный результат в стандартную структуру `,c.jsx(n.code,{children:`{ status: 'success', data }`}),` (`,c.jsx(n.code,{children:`CmsApiSuccessResponse`}),`). При выбросе исключения преобразует его через `,c.jsx(n.code,{children:`toApiErrorResponse()`}),` в `,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),` (`,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`) и однократно регистрирует неожиданные ошибки (не `,c.jsx(n.code,{children:`ErrorCenterError`}),`) в `,c.jsx(n.code,{children:`ErrorCenter.on()`}),` под группой `,c.jsx(n.code,{children:`'api'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (() => PromiseLike<T> | T) | PromiseLike<T> | T`}),` — выполняемая функция, `,c.jsx(n.code,{children:`Promise`}),` или значение.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T = unknown`}),` — возвращаемый тип колбэка или тип внутри `,c.jsx(n.code,{children:`PromiseLike`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<Awaited<T>>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<Awaited<T>>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) при успешном выполнении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) при перехвате ошибки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsRoleManager, executeCmsApi } from '@dxtmisha/cms-api'

const result = await executeCmsApi(async () => {
  const manager = new CmsRoleManager().setPage(1, 20)
  return await manager.toJSONList()
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta)
} else {
  console.error(result.code, result.message)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};