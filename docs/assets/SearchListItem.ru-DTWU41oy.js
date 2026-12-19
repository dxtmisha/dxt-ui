import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/SearchListItem - Управление Элементом Поиска`}),`
`,c.jsx(n.h1,{id:`класс-searchlistitem`,children:`Класс SearchListItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SearchListItem`}),` представляет текущее состояние ввода поиска. Он управляет значением для поиска и определяет, следует ли запускать операцию поиска на основе настроенных параметров.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление значением`}),` — предоставляет удобные методы для получения и установки строки поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Логика активации`}),` — определяет, должен ли быть запущен поиск, основываясь на длине строки поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типизация`}),` — включает Type Guards для проверки заполненности значения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`SearchListItem(value, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string | undefined`}),` — начальное значение поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: SearchListOptions`}),` — экземпляр `,c.jsx(n.code,{children:`SearchListOptions`}),` для получения лимита поиска.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ limit: 3 })
const item = new SearchListItem('he', options)

console.log(item.isSearch()) // false (длина < 3)
item.set('hello')
console.log(item.isSearch()) // true (длина >= 3)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Проверяет, что текущее значение не является пустым или undefined.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch(): boolean`}),` — Проверяет, следует ли выполнять поиск (значение существует И длина >= лимита).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Возвращает текущее значение поиска в виде строки.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: string): this`}),` — Устанавливает новое значение поиска и возвращает текущий экземпляр.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`is()`}),` и `,c.jsx(n.code,{children:`isSearch()`}),` проверяют строку после `,c.jsx(n.code,{children:`trim()`}),`, а `,c.jsx(n.code,{children:`get()`}),` возвращает исходную строку с внешними пробелами. Длина для `,c.jsx(n.code,{children:`limit`}),` измеряется в единицах UTF-16 (`,c.jsx(n.code,{children:`String.length`}),`). Изменения общего `,c.jsx(n.code,{children:`SearchListOptions`}),` учитываются при следующей проверке. `,c.jsx(n.code,{children:`set()`}),` без аргумента сбрасывает значение в undefined.`]}),`
`,c.jsx(n.h2,{id:`активация-поиска`,children:`Активация поиска`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SearchListItem`}),` выступает в роли фильтра, который определяет, должна ли система поиска начать обработку данных. Это реализуется через метод `,c.jsx(n.code,{children:`isSearch()`}),`, который использует опцию `,c.jsx(n.code,{children:`limit`}),` из `,c.jsx(n.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Минимальная длина (`,c.jsx(n.code,{children:`limit`}),`)`]}),`: Поиск считается активным только в том случае, если количество символов в строке поиска больше или равно установленному лимиту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поведение по умолчанию`}),`: По умолчанию лимит равен `,c.jsx(n.code,{children:`2`}),`. Это означает, что поиск по букве `,c.jsx(n.code,{children:`"а"`}),` не запустит процесс сопоставления, а по `,c.jsx(n.code,{children:`"ад"`}),` или `,c.jsx(n.code,{children:`"админ"`}),` — запустит.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Эта логика помогает избежать лишних вычислений и "шумных" результатов, когда пользователь ввел только один символ.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};