import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/SearchListItem - Управление Элементом Поиска`}),`
`,c.jsx(t.h1,{id:`класс-searchlistitem`,children:`Класс SearchListItem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`SearchListItem`}),` представляет текущее состояние ввода поиска. Он управляет значением для поиска и определяет, следует ли запускать операцию поиска на основе настроенных параметров.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление значением`}),` — предоставляет удобные методы для получения и установки строки поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Логика активации`}),` — определяет, должен ли быть запущен поиск, основываясь на длине строки поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типизация`}),` — включает Type Guards для проверки заполненности значения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`SearchListItem(value, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string | undefined`}),` — начальное значение поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: SearchListOptions`}),` — экземпляр `,c.jsx(t.code,{children:`SearchListOptions`}),` для получения лимита поиска.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ limit: 3 })
const item = new SearchListItem('he', options)

console.log(item.isSearch()) // false (длина < 3)
item.set('hello')
console.log(item.isSearch()) // true (длина >= 3)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Проверяет, что текущее значение не является пустым или undefined.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch(): boolean`}),` — Проверяет, следует ли выполнять поиск (значение существует И длина >= лимита).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Возвращает текущее значение поиска в виде строки.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: string): this`}),` — Устанавливает новое значение поиска и возвращает текущий экземпляр.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`is()`}),` и `,c.jsx(t.code,{children:`isSearch()`}),` проверяют строку после `,c.jsx(t.code,{children:`trim()`}),`, а `,c.jsx(t.code,{children:`get()`}),` возвращает исходную строку с внешними пробелами. Длина для `,c.jsx(t.code,{children:`limit`}),` измеряется в единицах UTF-16 (`,c.jsx(t.code,{children:`String.length`}),`). Изменения общего `,c.jsx(t.code,{children:`SearchListOptions`}),` учитываются при следующей проверке. `,c.jsx(t.code,{children:`set()`}),` без аргумента сбрасывает значение в undefined.`]}),`
`,c.jsx(t.h2,{id:`активация-поиска`,children:`Активация поиска`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`SearchListItem`}),` выступает в роли фильтра, который определяет, должна ли система поиска начать обработку данных. Это реализуется через метод `,c.jsx(t.code,{children:`isSearch()`}),`, который использует опцию `,c.jsx(t.code,{children:`limit`}),` из `,c.jsx(t.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Минимальная длина (`,c.jsx(t.code,{children:`limit`}),`)`]}),`: Поиск считается активным только в том случае, если количество символов в строке поиска больше или равно установленному лимиту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поведение по умолчанию`}),`: По умолчанию лимит равен `,c.jsx(t.code,{children:`2`}),`. Это означает, что поиск по букве `,c.jsx(t.code,{children:`"а"`}),` не запустит процесс сопоставления, а по `,c.jsx(t.code,{children:`"ад"`}),` или `,c.jsx(t.code,{children:`"админ"`}),` — запустит.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Эта логика помогает избежать лишних вычислений и "шумных" результатов, когда пользователь ввел только один символ.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};