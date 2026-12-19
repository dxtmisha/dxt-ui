import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useFormattersRef - Форматирование списка`}),`
`,c.jsx(n.h1,{id:`useformattersref`,children:c.jsx(n.code,{children:`useFormattersRef`})}),`
`,c.jsx(n.p,{children:`Композабл для реактивного форматирования списков данных на основе заданных правил для каждого свойства.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: RefType<List | undefined>`}),` — исходный список данных (Ref или ComputedRef).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Options`}),` — настройки форматирования для каждого свойства:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: FormattersType`}),` — тип форматировщика (`,c.jsx(n.code,{children:`currency`}),`, `,c.jsx(n.code,{children:`date`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`number`}),`, `,c.jsx(n.code,{children:`plural`}),`, `,c.jsx(n.code,{children:`unit`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: object`}),` — дополнительные настройки для конкретного типа (например, код валюты, формат даты).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: function`}),` — пользовательская функция для преобразования значения.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Возвращает (`,c.jsx(n.code,{children:`UseFormattersRef<List, Options>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listFormat: ComputedRef<FormattersReturn<List, Options>>`}),` — отформатированный список данных. К элементам добавляются поля вида `,c.jsx(n.code,{children:`{property}Format`}),` для каждого свойства, указанного в `,c.jsx(n.code,{children:`options`}),`. Автоматически обновляется при смене локали `,c.jsx(n.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — количество записей в списке.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Options extends FormattersOptionsList`}),` — тип параметров форматирования каждого свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`List extends FormattersListProp`}),` — тип исходного списка (может быть массивом или одним элементом).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};