import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useTranslateRef - Локализация и перевод`}),`
`,c.jsx(t.h1,{id:`usetranslateref`,children:c.jsx(t.code,{children:`useTranslateRef`})}),`
`,c.jsx(t.p,{children:`Composable для получения реактивных переводов на основе ключей или массива ключей. Он автоматически обновляется при изменении языка приложения.`}),`
`,c.jsxs(t.p,{children:[`При смене языка устаревшие обновления ref игнорируются. `,c.jsx(t.code,{children:`TranslateInstance`}),` отдельно сохраняет исходные язык и регион загрузки: поздний словарь предыдущего языка не перезапишет кеш текущей локали, в том числе для новых вызовов хука.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: T extends (string | string[])[]`}),` — массив ключей или кортежей ключей для перевода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateInstance?: TranslateInstance`}),` — пользовательский экземпляр `,c.jsx(t.code,{children:`TranslateInstance`}),` (по умолчанию `,c.jsx(t.code,{children:`Translate.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ShallowRef<TranslateList<T>>`}),` — поверхностная реактивная ссылка, содержащая переведенные тексты.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useTranslateRef, t } from '@dxtmisha/functional'

// Базовое использование
const translations = useTranslateRef(['home.title', 'home.description'])

// Использование сокращения 't'
const labels = t(['button.save', 'button.cancel'])

// В шаблоне: <h1>{{ translations['home.title'] }}</h1>
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};