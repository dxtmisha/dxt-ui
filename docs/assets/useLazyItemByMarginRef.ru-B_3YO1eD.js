import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useLazyItemByMarginRef - Ленивая загрузка по отступу`}),`
`,c.jsx(t.h1,{id:`uselazyitembymarginref`,children:c.jsx(t.code,{children:`useLazyItemByMarginRef`})}),`
`,c.jsxs(t.p,{children:[`Composable для отслеживания появления элемента на экране с использованием `,c.jsx(t.code,{children:`IntersectionObserver`}),`. Оптимизирован за счет использования единого экземпляра наблюдателя для одинаковых значений `,c.jsx(t.code,{children:`rootMargin`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Несколько вызовов для одного элемента и отступа получают независимые регистрации. `,c.jsx(t.code,{children:`lazyItem`}),` относится к текущей регистрации, а `,c.jsx(t.code,{children:`removeLazyItem()`}),` удаляет только её. Регистрация также освобождается при завершении scope, в котором создан хук. Наблюдение элемента продолжается, пока остаётся хотя бы одна регистрация.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefType<HTMLElement | undefined>`}),` — реактивная ссылка на отслеживаемый HTML-элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rootMargin: string`}),` — отступ для `,c.jsx(t.code,{children:`IntersectionObserver`}),` (например, `,c.jsx(t.code,{children:`'100px 0px'`}),`). По умолчанию: `,c.jsx(t.code,{children:`'128px 0px'`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lazyItemStatus: ShallowRef<boolean>`}),` — статус видимости элемента (пересекает ли он область с учетом `,c.jsx(t.code,{children:`rootMargin`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lazyItem: LazyItem | undefined`}),` — (getter) объект с подробной информацией об отслеживании (ratio, entry и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeLazyItem: () => void`}),` — удаление только текущей регистрации из отслеживания.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useLazyItemByMarginRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { lazyItemStatus } = useLazyItemByMarginRef(element, '128px 0px')

// lazyItemStatus.value станет true, когда элемент окажется в 128px от области видимости
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};