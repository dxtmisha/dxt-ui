import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useFormattersRef - Форматирование списка`}),`
`,c.jsx(t.h1,{id:`useformattersref`,children:c.jsx(t.code,{children:`useFormattersRef`})}),`
`,c.jsx(t.p,{children:`Композабл для реактивного форматирования списков данных на основе заданных правил для каждого свойства.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: RefType<List | undefined>`}),` — исходный список данных (Ref или ComputedRef).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Options`}),` — настройки форматирования для каждого свойства:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: FormattersType`}),` — тип форматировщика (`,c.jsx(t.code,{children:`currency`}),`, `,c.jsx(t.code,{children:`date`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`number`}),`, `,c.jsx(t.code,{children:`plural`}),`, `,c.jsx(t.code,{children:`unit`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: object`}),` — дополнительные настройки для конкретного типа (например, код валюты, формат даты).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: function`}),` — пользовательская функция для преобразования значения.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Возвращает (`,c.jsx(t.code,{children:`UseFormattersRef<List, Options>`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listFormat: ComputedRef<FormattersReturn<List, Options>>`}),` — отформатированный список данных. К элементам добавляются поля вида `,c.jsx(t.code,{children:`{property}Format`}),` для каждого свойства, указанного в `,c.jsx(t.code,{children:`options`}),`. Автоматически обновляется при смене локали `,c.jsx(t.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — количество записей в списке.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Options extends FormattersOptionsList`}),` — тип параметров форматирования каждого свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`List extends FormattersListProp`}),` — тип исходного списка (может быть массивом или одним элементом).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useFormattersRef } from '@dxtmisha/functional'
import { FormattersType } from '@dxtmisha/functional-basic'

const items = ref([
  { id: 1, price: 100, firstName: 'Иван', lastName: 'Иванов' },
  { id: 2, price: 250, firstName: 'Анна', lastName: 'Петрова' }
])

const { listFormat } = useFormattersRef(items, {
  price: { type: FormattersType.currency },
  name: { type: FormattersType.name }
})

// listFormat.value будет содержать:
// [
//   { ..., priceFormat: '100,00 ₽', nameFormat: 'Иван Иванов' },
//   { ..., priceFormat: '250,00 ₽', nameFormat: 'Анна Петрова' }
// ]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};