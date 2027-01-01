import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Functions/replacePrefix - Замена префикса URL для социальной сети`}),`
`,c.jsx(t.h1,{id:`replaceprefix`,children:c.jsx(t.code,{children:`replacePrefix`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`replacePrefix`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Заменяет распознанный шаблон префикса домена в строке на полный канонический префикс URL на основе конфигурации социальной сети (`,c.jsx(t.code,{children:`InputSocialItem`}),`). Автоматически удаляет избыточные начальные слэши (`,c.jsx(t.code,{children:`/`}),`) и символы никнейма (`,c.jsx(t.code,{children:`@`}),`) из остатка строки для формирования стандартизированной ссылки на профиль.`]}),`
`,c.jsx(t.h2,{id:`обзор`,children:`Обзор`}),`
`,c.jsxs(t.p,{children:[`При вводе идентификаторов социальных сетей пользователи используют различные форматы: простые никнеймы (`,c.jsx(t.code,{children:`dxtmisha`}),`), никнеймы с префиксом (`,c.jsx(t.code,{children:`@dxtmisha`}),`), домены с лишними слэшами (`,c.jsx(t.code,{children:`github.com///dxtmisha`}),`) или составные ссылки (`,c.jsx(t.code,{children:`github.com/@dxtmisha`}),`). Функция `,c.jsx(t.code,{children:`replacePrefix`}),` нормализует эти вариации в единый канонический URL с использованием свойств `,c.jsx(t.code,{children:`prefixClear`}),` и `,c.jsx(t.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация префикса:`}),` заменяет совпавший доменный префикс (`,c.jsx(t.code,{children:`prefixClear`}),`) на полный URL (`,c.jsx(t.code,{children:`prefix`}),`, например `,c.jsx(t.code,{children:`https://github.com/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка разделителей и знака @:`}),` удаляет одиночные и множественные начальные слэши и символы `,c.jsx(t.code,{children:`@`}),` (`,c.jsx(t.code,{children:`///`}),`, `,c.jsx(t.code,{children:`@@`}),`, `,c.jsx(t.code,{children:`/@/@`}),`) из оставшейся части пути.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение вложенных путей и параметров:`}),` полностью сохраняет вложенные пути, параметры запроса (`,c.jsx(t.code,{children:`?tab=repositories`}),`) и фрагменты хэша (`,c.jsx(t.code,{children:`#readme`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Недеструктивность:`}),` возвращает исходную строку без изменений, если конфигурация `,c.jsx(t.code,{children:`prefixClear`}),` или `,c.jsx(t.code,{children:`prefix`}),` отсутствует, либо если строка не совпадает с шаблоном префикса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Требования к шаблону:`}),` регулярное выражение `,c.jsx(t.code,{children:`prefixClear`}),` в `,c.jsx(t.code,{children:`InputSocialItem`}),` должно начинаться с якоря `,c.jsx(t.code,{children:`^`}),` и не должно содержать stateful-флаги (`,c.jsx(t.code,{children:`g`}),` или `,c.jsx(t.code,{children:`y`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Входной URL, ссылка или строка для форматирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: InputSocialItem`}),` — Конфигурация социальной сети, содержащая `,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`prefixClear`}),` и метаданные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMatched?: boolean`}),` — Опциональный флаг предварительного сопоставления с `,c.jsx(t.code,{children:`prefixClear`}),` (если передан, внутренняя проверка регулярного выражения пропускается для оптимизации производительности).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`возвращает`,children:`Возвращает`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string`}),` — Возвращает отформатированный URL с полным префиксом либо исходную строку, если совпадение не найдено или замена не требуется.`]}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { InputSocialType, type InputSocialItem } from '@dxtmisha/media'

const githubItem: InputSocialItem = {
  code: InputSocialType.github,
  name: 'GitHub',
  prefixClear: /^github\\.com(?:\\/|$)/i,
  prefix: 'https://github.com/'
}

// Стандартная замена префикса
replacePrefix('github.com/dxtmisha', githubItem) // 'https://github.com/dxtmisha'
replacePrefix('github.com', githubItem) // 'https://github.com/'

// Очистка начальных символов @ и повторяющихся слэшей
replacePrefix('github.com/@dxtmisha', githubItem) // 'https://github.com/dxtmisha'
replacePrefix('github.com///dxtmisha', githubItem) // 'https://github.com/dxtmisha'
replacePrefix('github.com/@/@dxtmisha', githubItem) // 'https://github.com/dxtmisha'

// Сохранение вложенных путей, query-параметров и хэшей
replacePrefix('github.com/dxtmisha/dxt-ui?tab=stars#readme', githubItem)
// 'https://github.com/dxtmisha/dxt-ui?tab=stars#readme'

// Несовпадающие значения возвращаются без изменений
replacePrefix('gitlab.com/dxtmisha', githubItem) // 'gitlab.com/dxtmisha'
replacePrefix('dxtmisha', githubItem) // 'dxtmisha'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};