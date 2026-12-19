import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/getInject - Безопасное получение внедренного значения`}),`
`,c.jsx(n.h1,{id:`getinject`,children:c.jsx(n.code,{children:`getInject`})}),`
`,c.jsxs(n.p,{children:[`Утилитарная функция, которая безопасно читает внедрённое значение (provide/inject) по ключу или `,c.jsx(n.code,{children:`InjectionKey`}),` при наличии активного контекста внедрения Vue (`,c.jsx(n.code,{children:`hasInjectionContext()`}),`). Сохраняет любые ложные значения (`,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`NaN`}),`) и считает отсутствующими только `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),`, возвращая опциональное резервное значение `,c.jsx(n.code,{children:`defaultValue`}),`. При вызове вне контекста внедрения возвращает `,c.jsx(n.code,{children:`defaultValue`}),` без вывода предупреждений в консоль.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: InjectionKey<T> | string`}),` — Строковый ключ или типизированный `,c.jsx(n.code,{children:`InjectionKey<T>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D | (() => D)`}),` — Опциональное резервное значение или фабрика, вызываемая при отсутствии значения или вызове вне контекста.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`InjectedValue<T, D>`}),` — Предоставленное значение, `,c.jsx(n.code,{children:`defaultValue`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type InjectionKey } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};