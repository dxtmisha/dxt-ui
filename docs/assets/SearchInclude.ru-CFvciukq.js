import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/SearchInclude - Помощник реактивного поиска по списку`}),`
`,c.jsx(t.h1,{id:`класс-searchinclude`,children:`Класс SearchInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`SearchInclude<T extends SearchItem = SearchItem>`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` оборачивает `,c.jsx(t.code,{children:`useSearchRef`}),` из `,c.jsx(t.code,{children:`@dxtmisha/functional`}),` для реактивной клиентской фильтрации списков, выбора колонок поиска (`,c.jsx(t.code,{children:`props.searchColumns`}),` с резервным `,c.jsx(t.code,{children:`columns`}),`), опциональной задержки ввода (`,c.jsx(t.code,{children:`searchOptions`}),`) и форматирования совпадений (`,c.jsx(t.code,{children:`SearchFormatList`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`На базе `,c.jsx(t.code,{children:`useSearchRef`})]}),` — делегирует экранирование регулярных выражений, debounce (`,c.jsx(t.code,{children:`delay`}),`), порог длины (`,c.jsx(t.code,{children:`limit`}),`) и форматирование результатов без дублирования логики поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Реактивное отслеживание через `,c.jsx(t.code,{children:`toRef`})]}),` — использует `,c.jsx(t.code,{children:`toRef(props, 'search', '')`}),`, благодаря чему запрос отслеживается даже если ключ `,c.jsx(t.code,{children:`search`}),` изначально отсутствовал в реактивном объекте, а замороженные plain-объекты читаются без предупреждений Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Приоритетное разрешение колонок`}),` — отдаёт приоритет непустому `,c.jsx(t.code,{children:`props.searchColumns`}),`, а иначе использует переданный в конструктор массив или callback `,c.jsx(t.code,{children:`columns`}),` (`,c.jsx(t.code,{children:`() => SearchColumns<T>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Неизменяемость данных и SSR-изоморфизм`}),` — не мутирует исходный массив `,c.jsx(t.code,{children:`props.list`}),`; таймеры debounce не запускаются в SSR (`,c.jsx(t.code,{children:`isDomRuntime()`}),`) и автоматически очищаются при завершении `,c.jsx(t.code,{children:`effectScope`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Готовность к конвейеру`}),` — спроектирован для связки с последующей сортировкой (`,c.jsx(t.code,{children:`TableSort`}),`) и пагинацией (`,c.jsx(t.code,{children:`PaginationInclude`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: ReturnType<typeof useSearchRef<T, SearchColumns<T>>>`}),` — Внутренний реактивный экземпляр, возвращённый `,c.jsx(t.code,{children:`useSearchRef`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует реактивное состояние поиска по `,c.jsx(t.code,{children:`props.list`}),`, разрешая колонки из `,c.jsx(t.code,{children:`props.searchColumns`}),` или резервного параметра `,c.jsx(t.code,{children:`columns`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<SearchPropsInclude<T>>`}),` — Свойства поиска компонента (`,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`searchColumns`}),`, `,c.jsx(t.code,{children:`searchOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns?: SearchColumns<T> | (() => SearchColumns<T>)`}),` — Необязательный резервный массив колонок или callback, возвращающий ключи полей для поиска.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SearchInclude<T>`}),` — Инициализированный экземпляр помощника поиска.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchInclude } from '@dxtmisha/constructor'

const search = new SearchInclude(
  props,
  () => columns.list
)
`})}),`
`,c.jsx(t.h3,{id:`реактивное-состояние-и-геттеры`,children:`Реактивное состояние и геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get length(): number`}),` — Возвращает количество найденных элементов в `,c.jsx(t.code,{children:`list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get list(): SearchFormatList<T, SearchColumns<T>>`}),` — Возвращает отфильтрованный (и отформатированный при активном поиске) список элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get loading(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, пока активна задержка debounce-поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get search(): string`}),` — Возвращает текущую строку поиска (`,c.jsx(t.code,{children:`''`}),`, если не задана).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если поиск активен (запрос достиг минимальной длины).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`searchpropsinclude`,children:`SearchPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[]`}),` — Входной массив элементов для фильтрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Строка поискового запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchColumns?: string[]`}),` — Явный список колонок/полей для поиска (переопределяет резервный `,c.jsx(t.code,{children:`columns`}),`, если не пуст).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchOptions?: SearchOptions`}),` — Дополнительные настройки поиска (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`delay`}),` и т.д.).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`SearchInclude`}),` выступает первым этапом реактивного конвейера данных в `,c.jsx(t.code,{children:`Table`}),` (`,c.jsx(t.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};