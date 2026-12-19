import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/SearchInclude - Помощник реактивного поиска по списку`}),`
`,c.jsx(n.h1,{id:`класс-searchinclude`,children:`Класс SearchInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SearchInclude<T extends SearchItem = SearchItem>`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` оборачивает `,c.jsx(n.code,{children:`useSearchRef`}),` из `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` для реактивной клиентской фильтрации списков, выбора колонок поиска (`,c.jsx(n.code,{children:`props.searchColumns`}),` с резервным `,c.jsx(n.code,{children:`columns`}),`), опциональной задержки ввода (`,c.jsx(n.code,{children:`searchOptions`}),`) и форматирования совпадений (`,c.jsx(n.code,{children:`SearchFormatList`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`На базе `,c.jsx(n.code,{children:`useSearchRef`})]}),` — делегирует экранирование регулярных выражений, debounce (`,c.jsx(n.code,{children:`delay`}),`), порог длины (`,c.jsx(n.code,{children:`limit`}),`) и форматирование результатов без дублирования логики поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Реактивное отслеживание через `,c.jsx(n.code,{children:`toRef`})]}),` — использует `,c.jsx(n.code,{children:`toRef(props, 'search', '')`}),`, благодаря чему запрос отслеживается даже если ключ `,c.jsx(n.code,{children:`search`}),` изначально отсутствовал в реактивном объекте, а замороженные plain-объекты читаются без предупреждений Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Приоритетное разрешение колонок`}),` — отдаёт приоритет непустому `,c.jsx(n.code,{children:`props.searchColumns`}),`, а иначе использует переданный в конструктор массив или callback `,c.jsx(n.code,{children:`columns`}),` (`,c.jsx(n.code,{children:`() => SearchColumns<T>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Неизменяемость данных и SSR-изоморфизм`}),` — не мутирует исходный массив `,c.jsx(n.code,{children:`props.list`}),`; таймеры debounce не запускаются в SSR (`,c.jsx(n.code,{children:`isDomRuntime()`}),`) и автоматически очищаются при завершении `,c.jsx(n.code,{children:`effectScope`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Готовность к конвейеру`}),` — спроектирован для связки с последующей сортировкой (`,c.jsx(n.code,{children:`TableSort`}),`) и пагинацией (`,c.jsx(n.code,{children:`PaginationInclude`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: ReturnType<typeof useSearchRef<T, SearchColumns<T>>>`}),` — Внутренний реактивный экземпляр, возвращённый `,c.jsx(n.code,{children:`useSearchRef`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует реактивное состояние поиска по `,c.jsx(n.code,{children:`props.list`}),`, разрешая колонки из `,c.jsx(n.code,{children:`props.searchColumns`}),` или резервного параметра `,c.jsx(n.code,{children:`columns`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<SearchPropsInclude<T>>`}),` — Свойства поиска компонента (`,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`searchColumns`}),`, `,c.jsx(n.code,{children:`searchOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns?: SearchColumns<T> | (() => SearchColumns<T>)`}),` — Необязательный резервный массив колонок или callback, возвращающий ключи полей для поиска.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SearchInclude<T>`}),` — Инициализированный экземпляр помощника поиска.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchInclude } from '@dxtmisha/constructor'

const search = new SearchInclude(
  props,
  () => columns.list
)
`})}),`
`,c.jsx(n.h3,{id:`реактивное-состояние-и-геттеры`,children:`Реактивное состояние и геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get length(): number`}),` — Возвращает количество найденных элементов в `,c.jsx(n.code,{children:`list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get list(): SearchFormatList<T, SearchColumns<T>>`}),` — Возвращает отфильтрованный (и отформатированный при активном поиске) список элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get loading(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, пока активна задержка debounce-поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get search(): string`}),` — Возвращает текущую строку поиска (`,c.jsx(n.code,{children:`''`}),`, если не задана).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если поиск активен (запрос достиг минимальной длины).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`searchpropsinclude`,children:`SearchPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[]`}),` — Входной массив элементов для фильтрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Строка поискового запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchColumns?: string[]`}),` — Явный список колонок/полей для поиска (переопределяет резервный `,c.jsx(n.code,{children:`columns`}),`, если не пуст).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchOptions?: SearchOptions`}),` — Дополнительные настройки поиска (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`delay`}),` и т.д.).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`SearchInclude`}),` выступает первым этапом реактивного конвейера данных в `,c.jsx(n.code,{children:`Table`}),` (`,c.jsx(n.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { SearchInclude } from '@dxtmisha/constructor'

export class CustomTable extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    search: {
      item: SearchInclude,
      parameters: () => [
        this.props,
        () => this.callInstanceArray('columns', item => item.list)
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};