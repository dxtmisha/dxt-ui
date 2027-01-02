import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getInject - Безопасное получение внедренного значения`}),`
`,c.jsx(t.h1,{id:`getinject`,children:c.jsx(t.code,{children:`getInject`})}),`
`,c.jsxs(t.p,{children:[`Утилитарная функция, которая безопасно читает внедрённое значение (provide/inject) по ключу или `,c.jsx(t.code,{children:`InjectionKey`}),` при наличии активного контекста внедрения Vue (`,c.jsx(t.code,{children:`hasInjectionContext()`}),`). Сохраняет любые ложные значения (`,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`NaN`}),`) и считает отсутствующими только `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),`, возвращая опциональное резервное значение `,c.jsx(t.code,{children:`defaultValue`}),`. При вызове вне контекста внедрения возвращает `,c.jsx(t.code,{children:`defaultValue`}),` без вывода предупреждений в консоль.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: InjectionKey<T> | string`}),` — Строковый ключ или типизированный `,c.jsx(t.code,{children:`InjectionKey<T>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: D | (() => D)`}),` — Опциональное резервное значение или фабрика, вызываемая при отсутствии значения или вызове вне контекста.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`InjectedValue<T, D>`}),` — Предоставленное значение, `,c.jsx(t.code,{children:`defaultValue`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type InjectionKey } from 'vue'
import { getInject } from '@dxtmisha/functional'

// 1. Со строковым ключом и значением по умолчанию
const theme = getInject('theme', 'dark') // string

// 2. С фабрикой значения по умолчанию
const config = getInject('config', () => ({ debug: false }))

// 3. С типизированным InjectionKey
interface UserService {
  name: string
}
const userKey: InjectionKey<UserService> = Symbol('user')
const user = getInject(userKey) // UserService | undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};