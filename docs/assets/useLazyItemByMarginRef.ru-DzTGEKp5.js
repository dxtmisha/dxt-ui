import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useLazyItemByMarginRef - Ленивая загрузка по отступу`}),`
`,c.jsx(n.h1,{id:`uselazyitembymarginref`,children:c.jsx(n.code,{children:`useLazyItemByMarginRef`})}),`
`,c.jsxs(n.p,{children:[`Composable для отслеживания появления элемента на экране с использованием `,c.jsx(n.code,{children:`IntersectionObserver`}),`. Оптимизирован за счет использования единого экземпляра наблюдателя для одинаковых значений `,c.jsx(n.code,{children:`rootMargin`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Несколько вызовов для одного элемента и отступа получают независимые регистрации. `,c.jsx(n.code,{children:`lazyItem`}),` относится к текущей регистрации, а `,c.jsx(n.code,{children:`removeLazyItem()`}),` удаляет только её. Регистрация также освобождается при завершении scope, в котором создан хук. Наблюдение элемента продолжается, пока остаётся хотя бы одна регистрация.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefType<HTMLElement | undefined>`}),` — реактивная ссылка на отслеживаемый HTML-элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rootMargin: string`}),` — отступ для `,c.jsx(n.code,{children:`IntersectionObserver`}),` (например, `,c.jsx(n.code,{children:`'100px 0px'`}),`). По умолчанию: `,c.jsx(n.code,{children:`'128px 0px'`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lazyItemStatus: ShallowRef<boolean>`}),` — статус видимости элемента (пересекает ли он область с учетом `,c.jsx(n.code,{children:`rootMargin`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lazyItem: LazyItem | undefined`}),` — (getter) объект с подробной информацией об отслеживании (ratio, entry и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeLazyItem: () => void`}),` — удаление только текущей регистрации из отслеживания.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useLazyItemByMarginRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { lazyItemStatus } = useLazyItemByMarginRef(element, '128px 0px')

// lazyItemStatus.value станет true, когда элемент окажется в 128px от области видимости
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};