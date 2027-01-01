import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getBindRef - Генерация привязок (реактивная)`}),`
`,c.jsx(t.h1,{id:`getbindref`,children:c.jsx(t.code,{children:`getBindRef`})}),`
`,c.jsxs(t.p,{children:[`Реактивная версия функции `,c.jsx(t.a,{href:`../getBind/getBind.ru.mdx`,children:c.jsx(t.code,{children:`getBind`})}),` для генерации свойств для подкомпонента на основе реактивных или обычных значений. Помогает создавать согласованные привязки при передаче пропсов от родительского компонента к дочернему, особенно при использовании Vue `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: RefOrNormal<T | R | undefined | null> | null`}),` — Входное значение. Может быть реактивной ссылкой или обычным объектом, содержащим несколько свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nameExtra: RefOrNormal<ItemList | undefined> | string = {}`}),` — Дополнительные параметры или имена свойств для объединения в итоговый объект привязки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string = 'value'`}),` — Имя свойства для основного значения (по умолчанию `,c.jsx(t.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`except: boolean = false`}),` — Если true, пропускает проверку на наличие первичного ключа в объекте `,c.jsx(t.code,{children:`value`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ComputedRef<ConstrBind<R>>`}),` — Реактивное вычисляемое свойство, содержащее объединенный объект свойств, готовый к привязке (например, через `,c.jsx(t.code,{children:`v-bind`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { getBindRef } from '@dxtmisha/functional'

const modelValue = ref('Привет')
const extraProps = { placeholder: 'Введите текст...' }

// Генерирует вычисляемую привязку: { value: 'Привет', placeholder: 'Введите текст...' }
const bindings = getBindRef(modelValue, extraProps)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};