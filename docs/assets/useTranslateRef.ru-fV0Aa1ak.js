import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useTranslateRef - Локализация и перевод`}),`
`,c.jsx(n.h1,{id:`usetranslateref`,children:c.jsx(n.code,{children:`useTranslateRef`})}),`
`,c.jsx(n.p,{children:`Composable для получения реактивных переводов на основе ключей или массива ключей. Он автоматически обновляется при изменении языка приложения.`}),`
`,c.jsxs(n.p,{children:[`При смене языка устаревшие обновления ref игнорируются. `,c.jsx(n.code,{children:`TranslateInstance`}),` отдельно сохраняет исходные язык и регион загрузки: поздний словарь предыдущего языка не перезапишет кеш текущей локали, в том числе для новых вызовов хука.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: T extends (string | string[])[]`}),` — массив ключей или кортежей ключей для перевода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateInstance?: TranslateInstance`}),` — пользовательский экземпляр `,c.jsx(n.code,{children:`TranslateInstance`}),` (по умолчанию `,c.jsx(n.code,{children:`Translate.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ShallowRef<TranslateList<T>>`}),` — поверхностная реактивная ссылка, содержащая переведенные тексты.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useTranslateRef, t } from '@dxtmisha/functional'

// Базовое использование
const translations = useTranslateRef(['home.title', 'home.description'])

// Использование сокращения 't'
const labels = t(['button.save', 'button.cancel'])

// В шаблоне: <h1>{{ translations['home.title'] }}</h1>
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};