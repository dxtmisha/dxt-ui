import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/registerCmsErrorCauses - Регистрация описаний ошибок CMS`}),`
`,c.jsx(n.h1,{id:`registercmserrorcauses`,children:c.jsx(n.code,{children:`registerCmsErrorCauses`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует справочник описаний ошибок CMS (`,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`) в целевой экземпляр `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` без перезаписи уже существующих записей. Перед добавлением вызывает `,c.jsx(n.code,{children:`errorCenter.has(cause.code, cause.group)`}),`, благодаря чему повторная инициализация идемпотентна, а приложение может заранее переопределить тексты сообщений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenter: ErrorCenterInstance = ErrorCenter.getItem()`}),` — целевой экземпляр `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` (по умолчанию глобальный `,c.jsx(n.code,{children:`ErrorCenter`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causes: ErrorCenterCauseList = cmsErrorCauseList`}),` — список описаний ошибок для регистрации (по умолчанию объединяет списки для `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`db`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, `,c.jsx(n.code,{children:`users`}),` и `,c.jsx(n.code,{children:`verification`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'
import { registerCmsErrorCauses } from '@dxtmisha/cms-api'

// Регистрация всех стандартных ошибок CMS в глобальном ErrorCenter
registerCmsErrorCauses()

// Или в изолированном экземпляре ErrorCenterInstance
const customCenter = new ErrorCenterInstance()
registerCmsErrorCauses(customCenter)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};