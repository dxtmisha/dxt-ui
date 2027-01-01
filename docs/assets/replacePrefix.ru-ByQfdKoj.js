import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Functions/replacePrefix - Замена префикса URL для социальной сети`}),`
`,c.jsx(n.h1,{id:`replaceprefix`,children:c.jsx(n.code,{children:`replacePrefix`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`replacePrefix`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Заменяет распознанный шаблон префикса домена в строке на полный канонический префикс URL на основе конфигурации социальной сети (`,c.jsx(n.code,{children:`InputSocialItem`}),`). Автоматически удаляет избыточные начальные слэши (`,c.jsx(n.code,{children:`/`}),`) и символы никнейма (`,c.jsx(n.code,{children:`@`}),`) из остатка строки для формирования стандартизированной ссылки на профиль.`]}),`
`,c.jsx(n.h2,{id:`обзор`,children:`Обзор`}),`
`,c.jsxs(n.p,{children:[`При вводе идентификаторов социальных сетей пользователи используют различные форматы: простые никнеймы (`,c.jsx(n.code,{children:`dxtmisha`}),`), никнеймы с префиксом (`,c.jsx(n.code,{children:`@dxtmisha`}),`), домены с лишними слэшами (`,c.jsx(n.code,{children:`github.com///dxtmisha`}),`) или составные ссылки (`,c.jsx(n.code,{children:`github.com/@dxtmisha`}),`). Функция `,c.jsx(n.code,{children:`replacePrefix`}),` нормализует эти вариации в единый канонический URL с использованием свойств `,c.jsx(n.code,{children:`prefixClear`}),` и `,c.jsx(n.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация префикса:`}),` заменяет совпавший доменный префикс (`,c.jsx(n.code,{children:`prefixClear`}),`) на полный URL (`,c.jsx(n.code,{children:`prefix`}),`, например `,c.jsx(n.code,{children:`https://github.com/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка разделителей и знака @:`}),` удаляет одиночные и множественные начальные слэши и символы `,c.jsx(n.code,{children:`@`}),` (`,c.jsx(n.code,{children:`///`}),`, `,c.jsx(n.code,{children:`@@`}),`, `,c.jsx(n.code,{children:`/@/@`}),`) из оставшейся части пути.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение вложенных путей и параметров:`}),` полностью сохраняет вложенные пути, параметры запроса (`,c.jsx(n.code,{children:`?tab=repositories`}),`) и фрагменты хэша (`,c.jsx(n.code,{children:`#readme`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Недеструктивность:`}),` возвращает исходную строку без изменений, если конфигурация `,c.jsx(n.code,{children:`prefixClear`}),` или `,c.jsx(n.code,{children:`prefix`}),` отсутствует, либо если строка не совпадает с шаблоном префикса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Требования к шаблону:`}),` регулярное выражение `,c.jsx(n.code,{children:`prefixClear`}),` в `,c.jsx(n.code,{children:`InputSocialItem`}),` должно начинаться с якоря `,c.jsx(n.code,{children:`^`}),` и не должно содержать stateful-флаги (`,c.jsx(n.code,{children:`g`}),` или `,c.jsx(n.code,{children:`y`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Входной URL, ссылка или строка для форматирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: InputSocialItem`}),` — Конфигурация социальной сети, содержащая `,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`prefixClear`}),` и метаданные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMatched?: boolean`}),` — Опциональный флаг предварительного сопоставления с `,c.jsx(n.code,{children:`prefixClear`}),` (если передан, внутренняя проверка регулярного выражения пропускается для оптимизации производительности).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`возвращает`,children:`Возвращает`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string`}),` — Возвращает отформатированный URL с полным префиксом либо исходную строку, если совпадение не найдено или замена не требуется.`]}),`
`,c.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { InputSocialType, type InputSocialItem } from '@dxtmisha/media'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};