import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/registerCmsErrorCauses - Регистрация описаний ошибок CMS`}),`
`,c.jsx(t.h1,{id:`registercmserrorcauses`,children:c.jsx(t.code,{children:`registerCmsErrorCauses`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует справочник описаний ошибок CMS (`,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`) в целевой экземпляр `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` без перезаписи уже существующих записей. Перед добавлением вызывает `,c.jsx(t.code,{children:`errorCenter.has(cause.code, cause.group)`}),`, благодаря чему повторная инициализация идемпотентна, а приложение может заранее переопределить тексты сообщений.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter: ErrorCenterInstance = ErrorCenter.getItem()`}),` — целевой экземпляр `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` (по умолчанию глобальный `,c.jsx(t.code,{children:`ErrorCenter`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causes: ErrorCenterCauseList = cmsErrorCauseList`}),` — список описаний ошибок для регистрации (по умолчанию объединяет списки для `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`db`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),`, `,c.jsx(t.code,{children:`users`}),` и `,c.jsx(t.code,{children:`verification`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'
import { registerCmsErrorCauses } from '@dxtmisha/cms-api'

// Регистрация всех стандартных ошибок CMS в глобальном ErrorCenter
registerCmsErrorCauses()

// Или в изолированном экземпляре ErrorCenterInstance
const customCenter = new ErrorCenterInstance()
registerCmsErrorCauses(customCenter)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};