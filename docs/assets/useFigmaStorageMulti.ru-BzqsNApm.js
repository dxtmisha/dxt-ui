import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-ref/Composables/useFigmaStorageMulti - Управление составным хранилищем`}),`
`,c.jsx(t.h1,{id:`usefigmastoragemulti`,children:c.jsx(t.code,{children:`useFigmaStorageMulti`})}),`
`,c.jsxs(t.p,{children:[`Композабл для комбинированной синхронизации данных между макетом Figma (`,c.jsx(t.code,{children:`document storage`}),`) и локальным хранилищем пользователя (`,c.jsx(t.code,{children:`client storage`}),`). Позволяет динамически управлять флагами сохранения в зависимости от пользовательских настроек плагина.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — идентификатор ключа хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inDocument?: RefOrNormal<boolean>`}),` — флаг или `,c.jsx(t.code,{children:`Ref`}),` для сохранения в макете документа Figma (по умолчанию `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inLocal?: RefOrNormal<boolean>`}),` — флаг или `,c.jsx(t.code,{children:`Ref`}),` для локального сохранения на машине пользователя (по умолчанию `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T`}),` — начальное значение по умолчанию.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ShallowRef<T | undefined>`}),` — реактивная ссылка на сохраненное значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDocument: Ref<boolean>`}),` — реактивный флаг сохранения в документе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLocal: Ref<boolean>`}),` — реактивный флаг локального сохранения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useFigmaStorageMulti } from '@dxtmisha/figma-ref'

const inDocument = ref(false)
const inLocal = ref(true)

const { item: apiKey } = useFigmaStorageMulti<string>(
  'user-api-key',
  inDocument,
  inLocal,
  ''
)

// При изменении apiKey значение будет сохранено в соответствии с флагами inDocument / inLocal
apiKey.value = 'sk-...'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};