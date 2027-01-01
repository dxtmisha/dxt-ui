import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/SortInclude - Помощник реактивной мультиколоночной сортировки списка`}),`
`,c.jsx(t.h1,{id:`класс-sortinclude`,children:`Класс SortInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`SortInclude<T = unknown>`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` оборачивает `,c.jsx(t.code,{children:`sortList`}),` из `,c.jsx(t.code,{children:`@dxtmisha/functional`}),` в Vue `,c.jsx(t.code,{children:`computed`}),`-свойства, обеспечивая реактивную одно- и мультиколоночную сортировку с поддержкой префиксов (`,c.jsx(t.code,{children:`-column`}),` / `,c.jsx(t.code,{children:`+column`}),`), объектных карт направлений, вложенных путей, пользовательских компараторов и приоритетных переопределений через конструктор.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкая спецификация мультиколоночной сортировки`}),` — поддерживает одиночный ключ колонки (`,c.jsx(t.code,{children:`'age'`}),`), префиксную нотацию (`,c.jsx(t.code,{children:`'-age'`}),`, `,c.jsx(t.code,{children:`'+name'`}),`), массивы или `,c.jsx(t.code,{children:`readonly`}),`-кортежи (`,c.jsx(t.code,{children:`['-category', '+name'] as const`}),`), а также карты направлений (`,c.jsx(t.code,{children:`{ category: 'asc', age: 'desc' }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Приоритетные переопределения в конструкторе`}),` — параметры `,c.jsx(t.code,{children:`sort`}),` и `,c.jsx(t.code,{children:`sortDir`}),` (обычные значения, `,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),` или функции-геттеры) имеют приоритет над `,c.jsx(t.code,{children:`props.sort`}),` и `,c.jsx(t.code,{children:`props.sortDir`}),`, при этом явная пустая строка `,c.jsx(t.code,{children:`''`}),` отключает сортировку без отката к `,c.jsx(t.code,{children:`props.sort`}),` (поддерживая 3-состоятельный цикл `,c.jsx(t.code,{children:`asc -> desc -> none`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Готовность к конвейеру (`,c.jsx(t.code,{children:`targetList`}),`)`]}),` — принимает статический массив, реактивный `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),` или функцию-геттер (например, `,c.jsx(t.code,{children:`() => search.list`}),`), сохраняя пустой отфильтрованный массив (`,c.jsx(t.code,{children:`[]`}),`) вместо возврата к неотфильтрованному `,c.jsx(t.code,{children:`props.list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мемоизация ссылок и неизменяемость данных`}),` — кэширует нормализованный список `,c.jsx(t.code,{children:`columns`}),` и результат `,c.jsx(t.code,{children:`sortedList`}),` в Vue `,c.jsx(t.code,{children:`computed`}),`; никогда не мутирует исходный массив вызывающей стороны.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Естественная и SSR-безопасная сортировка`}),` — делегирует сравнение `,c.jsx(t.code,{children:`sortList`}),` (`,c.jsx(t.code,{children:`Intl.Collator`}),`, обработка чисел, булевых значений, `,c.jsx(t.code,{children:`Date`}),`, размещение `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` в конце и защита путей от prototype pollution) с детерминированным выполнением в SSR без обращения к браузерным глобалам.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly columns: ComputedRef<SortColumnItem[]>`}),` — Нормализованный список активных спецификаций сортировки `,c.jsx(t.code,{children:`{ column, dir }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly sortedList: ComputedRef<T[]>`}),` — Кэшированный отсортированный (или поверхностно скопированный исходный) список элементов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует реактивное состояние сортировки для `,c.jsx(t.code,{children:`targetList`}),` (или `,c.jsx(t.code,{children:`props.list`}),`), разрешая активные колонки и направление из приоритетных аргументов конструктора или свойств `,c.jsx(t.code,{children:`props`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<SortPropsInclude<T>>`}),` — Свойства сортировки компонента (`,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`sort`}),`, `,c.jsx(t.code,{children:`sortDir`}),`, `,c.jsx(t.code,{children:`sortFunction`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetList?: SortIncludeList<T>`}),` — Необязательный приоритетный массив списка, реактивный `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),` или функция-геттер, возвращающая исходный список.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort?: SortIncludeSort`}),` — Необязательная приоритетная целевая колонка (колонки), реактивный `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),` или функция-геттер, переопределяющая `,c.jsx(t.code,{children:`props.sort`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortDir?: SortIncludeSortDir`}),` — Необязательное приоритетное направление сортировки (`,c.jsx(t.code,{children:`'asc' | 'desc'`}),`), реактивный `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),` или функция-геттер, переопределяющая `,c.jsx(t.code,{children:`props.sortDir`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`SortInclude<T>`}),` — Инициализированный экземпляр помощника сортировки.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { SortInclude } from '@dxtmisha/constructor'

const activeColumn = ref<string | undefined>('age')
const activeDir = ref<'asc' | 'desc' | undefined>('desc')

const sort = new SortInclude(
  props,
  () => search.list,
  activeColumn,
  activeDir
)
`})}),`
`,c.jsx(t.h3,{id:`реактивное-состояние-и-геттеры`,children:`Реактивное состояние и геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get column(): string | undefined`}),` — Возвращает основной активный ключ колонки сортировки (`,c.jsx(t.code,{children:`columns.value[0]?.column`}),`) или `,c.jsx(t.code,{children:`undefined`}),`, если сортировка неактивна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get dir(): SortDir`}),` — Возвращает основное активное направление сортировки (`,c.jsx(t.code,{children:`'asc'`}),` или `,c.jsx(t.code,{children:`'desc'`}),`), по умолчанию `,c.jsx(t.code,{children:`'asc'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSort(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если активна хотя бы одна валидная спецификация сортировки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): T[]`}),` — Возвращает мемоизированный массив `,c.jsx(t.code,{children:`sortedList.value`}),` (отсортированный при активной сортировке или неизменённую копию исходного списка).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`sortcolumn`,children:`SortColumn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | readonly string[] | Record<string, SortDir>`}),` — Одиночный ключ колонки (с необязательным префиксом `,c.jsx(t.code,{children:`-`}),`/`,c.jsx(t.code,{children:`+`}),`), массив/кортеж ключей колонок или объект-карта соответствия ключей направлениям.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortincludelist`,children:`SortIncludeList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly T[] | Readonly<Ref<readonly T[] | undefined>> | (() => readonly T[] | Readonly<Ref<readonly T[] | undefined>> | undefined)`}),` — Тип исходного списка, принимаемого параметром конструктора `,c.jsx(t.code,{children:`targetList`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortincludesort`,children:`SortIncludeSort`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`SortColumn | Readonly<Ref<SortColumn | undefined>> | (() => SortColumn | Readonly<Ref<SortColumn | undefined>> | undefined)`}),` — Тип приоритетной спецификации колонок, принимаемой параметром конструктора `,c.jsx(t.code,{children:`sort`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortincludesortdir`,children:`SortIncludeSortDir`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`SortDir | Readonly<Ref<SortDir | undefined>> | (() => SortDir | Readonly<Ref<SortDir | undefined>> | undefined)`}),` — Тип приоритетного направления сортировки, принимаемого параметром конструктора `,c.jsx(t.code,{children:`sortDir`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortpropsinclude`,children:`SortPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[]`}),` — Входной массив элементов, используемый когда `,c.jsx(t.code,{children:`targetList`}),` не передан или возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort?: SortColumn`}),` — Колонка (колонки) или путь к свойству для сортировки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortDir?: SortDir`}),` — Направление сортировки по умолчанию (`,c.jsx(t.code,{children:`'asc'`}),` или `,c.jsx(t.code,{children:`'desc'`}),`) для колонок без явного префикса `,c.jsx(t.code,{children:`-`}),`/`,c.jsx(t.code,{children:`+`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortFunction?: SortFunction<T>`}),` — Необязательная пользовательская функция сравнения `,c.jsx(t.code,{children:`(a, b, column?, dir?) => number`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`SortInclude`}),` служит базовым движком сортировки в `,c.jsx(t.code,{children:`Table`}),` (наследуется классом `,c.jsx(t.code,{children:`TableSort`}),`) и занимает центральный этап реактивного конвейера данных (`,c.jsx(t.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { SortInclude, type SortPropsInclude, type SortColumn } from '@dxtmisha/constructor'
import type { SortColumnItem, SortDir } from '@dxtmisha/functional'

export class CustomTableSort<T = unknown> extends SortInclude<T> {
  readonly sortColumn = ref<SortColumn | undefined>()
  readonly sortDirection = ref<SortDir | undefined>()

  constructor(
    props: Readonly<SortPropsInclude<T>>,
    targetList?: () => readonly T[] | undefined
  ) {
    super(
      props,
      targetList,
      () => this.sortColumn.value,
      () => this.sortDirection.value
    )
  }

  readonly onSort = (item: SortColumnItem): void => {
    this.sortColumn.value = item.column ?? ''
    this.sortDirection.value = item.dir
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};