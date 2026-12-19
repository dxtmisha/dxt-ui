import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/toApiErrorResponse - Нормализация ответа с ошибкой`}),`
`,c.jsx(n.h1,{id:`toapierrorresponse`,children:c.jsx(n.code,{children:`toApiErrorResponse`})}),`
`,c.jsxs(n.p,{children:[`Преобразует перехваченное исключение или произвольное значение ошибки в стандартизированный объект `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`), совместимый с `,c.jsx(n.code,{children:`ApiDataValidation`}),` и `,c.jsx(n.code,{children:`isApiSuccess()`}),` из `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`. Сохраняет доменный код и сообщение из `,c.jsx(n.code,{children:`ErrorCenterError`}),`, извлекает `,c.jsx(n.code,{children:`error.message`}),` из стандартного `,c.jsx(n.code,{children:`Error`}),`, принимает непустые строки напрямую и безопасно маскирует произвольные объекты или пустые значения кодом `,c.jsx(n.code,{children:`'SERVER_ERROR'`}),` и сообщением `,c.jsx(n.code,{children:`'Internal server error'`}),` без утечки стека вызовов и внутренних данных.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: unknown`}),` — необязательное перехваченное исключение или выброшенное значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` — нормализованный объект ошибки API:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status: 'error'`}),` — семантический статус ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string | number`}),` — доменный код из `,c.jsx(n.code,{children:`ErrorCenterError`}),` либо `,c.jsx(n.code,{children:`'SERVER_ERROR'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: string`}),` — читаемое сообщение об ошибке либо `,c.jsx(n.code,{children:`'Internal server error'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'
import { toApiErrorResponse } from '@dxtmisha/cms-api'

toApiErrorResponse(new ErrorCenterError({ group: 'cms-user', code: 'notFound' }))
// { status: 'error', code: 'notFound', message: 'notFound' }

toApiErrorResponse(new Error('Database timeout'))
// { status: 'error', code: 'SERVER_ERROR', message: 'Database timeout' }

toApiErrorResponse()
// { status: 'error', code: 'SERVER_ERROR', message: 'Internal server error' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};