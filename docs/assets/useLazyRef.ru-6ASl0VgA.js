import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useLazyRef - Ленивая загрузка`}),`
`,c.jsx(t.h1,{id:`uselazyref`,children:c.jsx(t.code,{children:`useLazyRef`})}),`
`,c.jsxs(t.p,{children:[`Composable для инициализации отслеживания появления элемента на экране с использованием `,c.jsx(t.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsx(t.p,{children:`Один элемент можно зарегистрировать несколько раз. Каждая регистрация получает собственное состояние и очистку; новое состояние сразу учитывает последнее событие пересечения. Наблюдение начинается один раз и прекращается после удаления последней регистрации.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: IntersectionObserverInit`}),` — настройки для `,c.jsx(t.code,{children:`IntersectionObserver`}),`. По умолчанию: `,c.jsx(t.code,{children:`{ rootMargin: '128px 0px' }`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`intersectionObserver: IntersectionObserver | undefined`}),` — экземпляр `,c.jsx(t.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(element?: HTMLElement, status?: ShallowRef<boolean>): LazyItem | undefined`}),` — получение регистрации по ref статуса из `,c.jsx(t.code,{children:`addLazyItem`}),`; без `,c.jsx(t.code,{children:`status`}),` возвращает первую активную регистрацию элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addLazyItem(element: Ref<HTMLElement | undefined>): ShallowRef<boolean>`}),` — добавление элемента для отслеживания (возвращает статус видимости).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeLazyItem(element?: HTMLElement): void`}),` — удаление всех регистраций указанного элемента из отслеживания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disconnectLazy(): void`}),` — прекращение отслеживания и отключение наблюдателя.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
import { useLazyRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { addLazyItem } = useLazyRef({ rootMargin: '200px' })

const isVisible = addLazyItem(element)

watch(isVisible, (visible) => {
  if (visible) {
    console.log('Элемент теперь виден!')
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};