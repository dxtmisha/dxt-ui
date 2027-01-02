import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useRouterList - Управление списком ссылок`}),`
`,c.jsx(t.h1,{id:`userouterlist`,children:c.jsx(t.code,{children:`useRouterList`})}),`
`,c.jsx(t.p,{children:`Управление списком ссылок для роутера. Позволяет создавать навигационные меню на основе списка данных, автоматически обрабатывая активное состояние и переходы.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: RefType<ConstrBind<T>[] | undefined>`}),` — список элементов навигации. Каждый элемент должен содержать `,c.jsx(t.code,{children:`value`}),` и `,c.jsx(t.code,{children:`label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: Ref<string> | string`}),` — изначально выбранный элемент или его значение. Если не указан, выбирается первый элемент списка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasTo?: boolean`}),` — автоматическое добавление свойства `,c.jsx(t.code,{children:`to`}),` к элементам списка для навигации (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
Объект с реактивными свойствами и методами управления:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ComputedRef<T | undefined>`}),` — Вычисляемое свойство, возвращающее объект текущего активного элемента на основе `,c.jsx(t.code,{children:`selected`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected: Ref<string>`}),` — Реактивная ссылка на значение (`,c.jsx(t.code,{children:`value`}),`) выбранного элемента. Позволяет как получать, так и устанавливать текущий выбор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label: ComputedRef<NumberOrString>`}),` — Вычисляемое свойство, возвращающее текстовую метку (`,c.jsx(t.code,{children:`label`}),`) текущего выбранного элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComputedRef<ConstrBind<T>[]>`}),` — Вычисляемый список элементов. Если `,c.jsx(t.code,{children:`hasTo`}),` установлен в `,c.jsx(t.code,{children:`true`}),`, каждый элемент автоматически дополняется свойством `,c.jsx(t.code,{children:`to`}),` для интеграции с маршрутизацией.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(name?: string): void`}),` — Метод для программного перехода к элементу по его имени (`,c.jsx(t.code,{children:`value`}),`). Обновляет `,c.jsx(t.code,{children:`selected`}),` и выполняет `,c.jsx(t.code,{children:`router.push`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toMain(): void`}),` — Метод для быстрого перехода к первому ("главному") элементу в списке `,c.jsx(t.code,{children:`list`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useRouterList } from '@dxtmisha/functional'

const menuItems = ref([
  { value: 'dashboard', label: 'Дашборд' },
  { value: 'settings', label: 'Настройки' }
])

// Инициализация с выбором 'dashboard' и автоматическим созданием свойства 'to'
const { list, selected, to } = useRouterList(menuItems, 'dashboard', true)

// Список будет содержать объекты с полем 'to', например:
// { value: 'dashboard', label: 'Дашборд', to: { name: 'dashboard' } }

// Программный переход
to('settings')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};