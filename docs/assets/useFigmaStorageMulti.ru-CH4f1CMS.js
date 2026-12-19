import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma-ref/Composables/useFigmaStorageMulti - Управление составным хранилищем`}),`
`,c.jsx(n.h1,{id:`usefigmastoragemulti`,children:c.jsx(n.code,{children:`useFigmaStorageMulti`})}),`
`,c.jsxs(n.p,{children:[`Композабл для комбинированной синхронизации данных между макетом Figma (`,c.jsx(n.code,{children:`document storage`}),`) и локальным хранилищем пользователя (`,c.jsx(n.code,{children:`client storage`}),`). Позволяет динамически управлять флагами сохранения в зависимости от пользовательских настроек плагина.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — идентификатор ключа хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inDocument?: RefOrNormal<boolean>`}),` — флаг или `,c.jsx(n.code,{children:`Ref`}),` для сохранения в макете документа Figma (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inLocal?: RefOrNormal<boolean>`}),` — флаг или `,c.jsx(n.code,{children:`Ref`}),` для локального сохранения на машине пользователя (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T`}),` — начальное значение по умолчанию.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ShallowRef<T | undefined>`}),` — реактивная ссылка на сохраненное значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDocument: Ref<boolean>`}),` — реактивный флаг сохранения в документе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLocal: Ref<boolean>`}),` — реактивный флаг локального сохранения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};