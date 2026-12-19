import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/SearchListMatcher - Логика Сопоставления Поиска`}),`
`,c.jsx(n.h1,{id:`класс-searchlistmatcher`,children:`Класс SearchListMatcher`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SearchListMatcher`}),` отвечает за основную логику сопоставления. Он преобразует текущую строку поиска в регулярное выражение и предоставляет методы для проверки соответствия различных значений данных этому выражению.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическая генерация RegExp`}),` — создаёт сопоставитель в конструкторе; после изменения запроса или опций нужно вызвать `,c.jsx(n.code,{children:`update()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Режимы поиска`}),` — поддерживает как стандартный частичный поиск, так и режим точного совпадения на основе `,c.jsx(n.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Эффективная проверка`}),` — использует высокопроизводительные методы регулярных выражений для поиска совпадений в данных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`SearchListMatcher(item, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: SearchListItem`}),` — состояние элемента поиска, содержащее значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: SearchListOptions`}),` — параметры конфигурации (например, `,c.jsx(n.code,{children:`findExactMatch`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListMatcher, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ findExactMatch: false })
const item = new SearchListItem('admin', options)
const matcher = new SearchListMatcher(item, options)

console.log(matcher.isSelection('System Administrator')) // true
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Проверяет, инициализировано ли внутреннее регулярное выражение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelection(value: string): boolean`}),` — Проверяет, соответствует ли данное значение текущему поисковому выражению.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): RegExp | undefined`}),` — Возвращает текущий экземпляр регулярного выражения.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(): void`}),` — Переинициализирует сопоставитель на основе текущего состояния элемента поиска и опций.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`режимы-поиска`,children:`Режимы поиска`}),`
`,c.jsxs(n.p,{children:[`Класс поддерживает два основных режима сопоставления, которые управляются опцией `,c.jsx(n.code,{children:`findExactMatch`}),` в `,c.jsx(n.code,{children:`SearchListOptions`}),`:`]}),`
`,c.jsx(n.h3,{id:`1-содержит-все-слова-по-умолчанию`,children:`1. Содержит все слова (По умолчанию)`}),`
`,c.jsxs(n.p,{children:[`Когда `,c.jsx(n.code,{children:`findExactMatch`}),` установлено в `,c.jsx(n.code,{children:`false`}),`, строка поиска разбивается на отдельные слова. Совпадение считается найденным только если `,c.jsx(n.strong,{children:`каждое слово`}),` присутствует в целевой строке, независимо от их порядка.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пример`}),`: Поиск `,c.jsx(n.code,{children:`"игровая мышь"`}),` найдет и `,c.jsx(n.code,{children:`"Мышь игровая"`}),`, и `,c.jsx(n.code,{children:`"Игровая профессиональная мышь"`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-точная-фраза`,children:`2. Точная фраза`}),`
`,c.jsxs(n.p,{children:[`Когда `,c.jsx(n.code,{children:`findExactMatch`}),` установлено в `,c.jsx(n.code,{children:`true`}),`, строка поиска рассматривается как единая непрерывная фраза. Совпадение считается найденным только если `,c.jsx(n.strong,{children:`точная последовательность`}),` символов (без учета регистра) присутствует в целевой строке.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пример`}),`: Поиск `,c.jsx(n.code,{children:`"игровая мышь"`}),` найдет `,c.jsx(n.code,{children:`"Классная игровая мышь"`}),`, но `,c.jsx(n.strong,{children:`не найдет`}),` `,c.jsx(n.code,{children:`"Мышь для игровой приставки"`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Активацию matcher определяет непустой запрос через `,c.jsx(n.code,{children:`SearchListItem.is()`}),`. Минимальную длину `,c.jsx(n.code,{children:`limit`}),` проверяет владелец `,c.jsx(n.code,{children:`SearchList`}),` через `,c.jsx(n.code,{children:`isSearch()`}),`. Без активного запроса `,c.jsx(n.code,{children:`get()`}),` возвращает `,c.jsx(n.code,{children:`undefined`}),`, а `,c.jsx(n.code,{children:`isSelection()`}),` — `,c.jsx(n.code,{children:`false`}),`. `,c.jsx(n.code,{children:`get()`}),` возвращает текущий экземпляр `,c.jsx(n.code,{children:`RegExp`}),`; обычные проверки не используют флаг `,c.jsx(n.code,{children:`g`}),` и дают одинаковый результат при повторении. В режиме всех слов запрос длиннее 128 символов использует fallback `,c.jsx(n.code,{children:`/^/`}),` из `,c.jsx(n.code,{children:`getSearchExp`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};