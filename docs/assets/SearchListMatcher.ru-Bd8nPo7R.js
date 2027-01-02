import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/SearchListMatcher - Логика Сопоставления Поиска`}),`
`,c.jsx(t.h1,{id:`класс-searchlistmatcher`,children:`Класс SearchListMatcher`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`SearchListMatcher`}),` отвечает за основную логику сопоставления. Он преобразует текущую строку поиска в регулярное выражение и предоставляет методы для проверки соответствия различных значений данных этому выражению.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическая генерация RegExp`}),` — создаёт сопоставитель в конструкторе; после изменения запроса или опций нужно вызвать `,c.jsx(t.code,{children:`update()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Режимы поиска`}),` — поддерживает как стандартный частичный поиск, так и режим точного совпадения на основе `,c.jsx(t.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Эффективная проверка`}),` — использует высокопроизводительные методы регулярных выражений для поиска совпадений в данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`SearchListMatcher(item, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: SearchListItem`}),` — состояние элемента поиска, содержащее значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: SearchListOptions`}),` — параметры конфигурации (например, `,c.jsx(t.code,{children:`findExactMatch`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListMatcher, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ findExactMatch: false })
const item = new SearchListItem('admin', options)
const matcher = new SearchListMatcher(item, options)

console.log(matcher.isSelection('System Administrator')) // true
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Проверяет, инициализировано ли внутреннее регулярное выражение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelection(value: string): boolean`}),` — Проверяет, соответствует ли данное значение текущему поисковому выражению.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): RegExp | undefined`}),` — Возвращает текущий экземпляр регулярного выражения.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(): void`}),` — Переинициализирует сопоставитель на основе текущего состояния элемента поиска и опций.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`режимы-поиска`,children:`Режимы поиска`}),`
`,c.jsxs(t.p,{children:[`Класс поддерживает два основных режима сопоставления, которые управляются опцией `,c.jsx(t.code,{children:`findExactMatch`}),` в `,c.jsx(t.code,{children:`SearchListOptions`}),`:`]}),`
`,c.jsx(t.h3,{id:`1-содержит-все-слова-по-умолчанию`,children:`1. Содержит все слова (По умолчанию)`}),`
`,c.jsxs(t.p,{children:[`Когда `,c.jsx(t.code,{children:`findExactMatch`}),` установлено в `,c.jsx(t.code,{children:`false`}),`, строка поиска разбивается на отдельные слова. Совпадение считается найденным только если `,c.jsx(t.strong,{children:`каждое слово`}),` присутствует в целевой строке, независимо от их порядка.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пример`}),`: Поиск `,c.jsx(t.code,{children:`"игровая мышь"`}),` найдет и `,c.jsx(t.code,{children:`"Мышь игровая"`}),`, и `,c.jsx(t.code,{children:`"Игровая профессиональная мышь"`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-точная-фраза`,children:`2. Точная фраза`}),`
`,c.jsxs(t.p,{children:[`Когда `,c.jsx(t.code,{children:`findExactMatch`}),` установлено в `,c.jsx(t.code,{children:`true`}),`, строка поиска рассматривается как единая непрерывная фраза. Совпадение считается найденным только если `,c.jsx(t.strong,{children:`точная последовательность`}),` символов (без учета регистра) присутствует в целевой строке.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пример`}),`: Поиск `,c.jsx(t.code,{children:`"игровая мышь"`}),` найдет `,c.jsx(t.code,{children:`"Классная игровая мышь"`}),`, но `,c.jsx(t.strong,{children:`не найдет`}),` `,c.jsx(t.code,{children:`"Мышь для игровой приставки"`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Активацию matcher определяет непустой запрос через `,c.jsx(t.code,{children:`SearchListItem.is()`}),`. Минимальную длину `,c.jsx(t.code,{children:`limit`}),` проверяет владелец `,c.jsx(t.code,{children:`SearchList`}),` через `,c.jsx(t.code,{children:`isSearch()`}),`. Без активного запроса `,c.jsx(t.code,{children:`get()`}),` возвращает `,c.jsx(t.code,{children:`undefined`}),`, а `,c.jsx(t.code,{children:`isSelection()`}),` — `,c.jsx(t.code,{children:`false`}),`. `,c.jsx(t.code,{children:`get()`}),` возвращает текущий экземпляр `,c.jsx(t.code,{children:`RegExp`}),`; обычные проверки не используют флаг `,c.jsx(t.code,{children:`g`}),` и дают одинаковый результат при повторении. В режиме всех слов запрос длиннее 128 символов использует fallback `,c.jsx(t.code,{children:`/^/`}),` из `,c.jsx(t.code,{children:`getSearchExp`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};