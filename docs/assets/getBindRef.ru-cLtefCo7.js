import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/getBindRef - Генерация привязок (реактивная)`}),`
`,c.jsx(n.h1,{id:`getbindref`,children:c.jsx(n.code,{children:`getBindRef`})}),`
`,c.jsxs(n.p,{children:[`Реактивная версия функции `,c.jsx(n.a,{href:`../getBind/getBind.ru.mdx`,children:c.jsx(n.code,{children:`getBind`})}),` для генерации свойств для подкомпонента на основе реактивных или обычных значений. Помогает создавать согласованные привязки при передаче пропсов от родительского компонента к дочернему, особенно при использовании Vue `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: RefOrNormal<T | R | undefined | null> | null`}),` — Входное значение. Может быть реактивной ссылкой или обычным объектом, содержащим несколько свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nameExtra: RefOrNormal<ItemList | undefined> | string = {}`}),` — Дополнительные параметры или имена свойств для объединения в итоговый объект привязки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string = 'value'`}),` — Имя свойства для основного значения (по умолчанию `,c.jsx(n.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`except: boolean = false`}),` — Если true, пропускает проверку на наличие первичного ключа в объекте `,c.jsx(n.code,{children:`value`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ComputedRef<ConstrBind<R>>`}),` — Реактивное вычисляемое свойство, содержащее объединенный объект свойств, готовый к привязке (например, через `,c.jsx(n.code,{children:`v-bind`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { getBindRef } from '@dxtmisha/functional'

const modelValue = ref('Привет')
const extraProps = { placeholder: 'Введите текст...' }

// Генерирует вычисляемую привязку: { value: 'Привет', placeholder: 'Введите текст...' }
const bindings = getBindRef(modelValue, extraProps)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};