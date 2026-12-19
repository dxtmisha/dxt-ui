import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useRouterList - Управление списком ссылок`}),`
`,c.jsx(n.h1,{id:`userouterlist`,children:c.jsx(n.code,{children:`useRouterList`})}),`
`,c.jsx(n.p,{children:`Управление списком ссылок для роутера. Позволяет создавать навигационные меню на основе списка данных, автоматически обрабатывая активное состояние и переходы.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: RefType<ConstrBind<T>[] | undefined>`}),` — список элементов навигации. Каждый элемент должен содержать `,c.jsx(n.code,{children:`value`}),` и `,c.jsx(n.code,{children:`label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: Ref<string> | string`}),` — изначально выбранный элемент или его значение. Если не указан, выбирается первый элемент списка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasTo?: boolean`}),` — автоматическое добавление свойства `,c.jsx(n.code,{children:`to`}),` к элементам списка для навигации (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
Объект с реактивными свойствами и методами управления:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ComputedRef<T | undefined>`}),` — Вычисляемое свойство, возвращающее объект текущего активного элемента на основе `,c.jsx(n.code,{children:`selected`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected: Ref<string>`}),` — Реактивная ссылка на значение (`,c.jsx(n.code,{children:`value`}),`) выбранного элемента. Позволяет как получать, так и устанавливать текущий выбор.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label: ComputedRef<NumberOrString>`}),` — Вычисляемое свойство, возвращающее текстовую метку (`,c.jsx(n.code,{children:`label`}),`) текущего выбранного элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComputedRef<ConstrBind<T>[]>`}),` — Вычисляемый список элементов. Если `,c.jsx(n.code,{children:`hasTo`}),` установлен в `,c.jsx(n.code,{children:`true`}),`, каждый элемент автоматически дополняется свойством `,c.jsx(n.code,{children:`to`}),` для интеграции с маршрутизацией.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(name?: string): void`}),` — Метод для программного перехода к элементу по его имени (`,c.jsx(n.code,{children:`value`}),`). Обновляет `,c.jsx(n.code,{children:`selected`}),` и выполняет `,c.jsx(n.code,{children:`router.push`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toMain(): void`}),` — Метод для быстрого перехода к первому ("главному") элементу в списке `,c.jsx(n.code,{children:`list`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};