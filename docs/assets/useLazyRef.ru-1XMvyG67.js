import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useLazyRef - Ленивая загрузка`}),`
`,c.jsx(n.h1,{id:`uselazyref`,children:c.jsx(n.code,{children:`useLazyRef`})}),`
`,c.jsxs(n.p,{children:[`Composable для инициализации отслеживания появления элемента на экране с использованием `,c.jsx(n.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsx(n.p,{children:`Один элемент можно зарегистрировать несколько раз. Каждая регистрация получает собственное состояние и очистку; новое состояние сразу учитывает последнее событие пересечения. Наблюдение начинается один раз и прекращается после удаления последней регистрации.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: IntersectionObserverInit`}),` — настройки для `,c.jsx(n.code,{children:`IntersectionObserver`}),`. По умолчанию: `,c.jsx(n.code,{children:`{ rootMargin: '128px 0px' }`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`intersectionObserver: IntersectionObserver | undefined`}),` — экземпляр `,c.jsx(n.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(element?: HTMLElement, status?: ShallowRef<boolean>): LazyItem | undefined`}),` — получение регистрации по ref статуса из `,c.jsx(n.code,{children:`addLazyItem`}),`; без `,c.jsx(n.code,{children:`status`}),` возвращает первую активную регистрацию элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addLazyItem(element: Ref<HTMLElement | undefined>): ShallowRef<boolean>`}),` — добавление элемента для отслеживания (возвращает статус видимости).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeLazyItem(element?: HTMLElement): void`}),` — удаление всех регистраций указанного элемента из отслеживания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disconnectLazy(): void`}),` — прекращение отслеживания и отключение наблюдателя.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
import { useLazyRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { addLazyItem } = useLazyRef({ rootMargin: '200px' })

const isVisible = addLazyItem(element)

watch(isVisible, (visible) => {
  if (visible) {
    console.log('Элемент теперь виден!')
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};