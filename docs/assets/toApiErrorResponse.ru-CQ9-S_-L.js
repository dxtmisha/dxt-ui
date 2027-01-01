import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/toApiErrorResponse - Нормализация ответа с ошибкой`}),`
`,c.jsx(t.h1,{id:`toapierrorresponse`,children:c.jsx(t.code,{children:`toApiErrorResponse`})}),`
`,c.jsxs(t.p,{children:[`Преобразует перехваченное исключение или произвольное значение ошибки в стандартизированный объект `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`), совместимый с `,c.jsx(t.code,{children:`ApiDataValidation`}),` и `,c.jsx(t.code,{children:`isApiSuccess()`}),` из `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`. Сохраняет доменный код и сообщение из `,c.jsx(t.code,{children:`ErrorCenterError`}),`, извлекает `,c.jsx(t.code,{children:`error.message`}),` из стандартного `,c.jsx(t.code,{children:`Error`}),`, принимает непустые строки напрямую и безопасно маскирует произвольные объекты или пустые значения кодом `,c.jsx(t.code,{children:`'SERVER_ERROR'`}),` и сообщением `,c.jsx(t.code,{children:`'Internal server error'`}),` без утечки стека вызовов и внутренних данных.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: unknown`}),` — необязательное перехваченное исключение или выброшенное значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` — нормализованный объект ошибки API:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status: 'error'`}),` — семантический статус ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string | number`}),` — доменный код из `,c.jsx(t.code,{children:`ErrorCenterError`}),` либо `,c.jsx(t.code,{children:`'SERVER_ERROR'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: string`}),` — читаемое сообщение об ошибке либо `,c.jsx(t.code,{children:`'Internal server error'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'
import { toApiErrorResponse } from '@dxtmisha/cms-api'

toApiErrorResponse(new ErrorCenterError({ group: 'cms-user', code: 'notFound' }))
// { status: 'error', code: 'notFound', message: 'notFound' }

toApiErrorResponse(new Error('Database timeout'))
// { status: 'error', code: 'SERVER_ERROR', message: 'Database timeout' }

toApiErrorResponse()
// { status: 'error', code: 'SERVER_ERROR', message: 'Internal server error' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};