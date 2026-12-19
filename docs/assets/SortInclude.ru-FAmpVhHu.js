import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/SortInclude - Помощник реактивной мультиколоночной сортировки списка`}),`
`,c.jsx(n.h1,{id:`класс-sortinclude`,children:`Класс SortInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SortInclude<T = unknown>`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` оборачивает `,c.jsx(n.code,{children:`sortList`}),` из `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` в Vue `,c.jsx(n.code,{children:`computed`}),`-свойства, обеспечивая реактивную одно- и мультиколоночную сортировку с поддержкой префиксов (`,c.jsx(n.code,{children:`-column`}),` / `,c.jsx(n.code,{children:`+column`}),`), объектных карт направлений, вложенных путей, пользовательских компараторов и приоритетных переопределений через конструктор.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкая спецификация мультиколоночной сортировки`}),` — поддерживает одиночный ключ колонки (`,c.jsx(n.code,{children:`'age'`}),`), префиксную нотацию (`,c.jsx(n.code,{children:`'-age'`}),`, `,c.jsx(n.code,{children:`'+name'`}),`), массивы или `,c.jsx(n.code,{children:`readonly`}),`-кортежи (`,c.jsx(n.code,{children:`['-category', '+name'] as const`}),`), а также карты направлений (`,c.jsx(n.code,{children:`{ category: 'asc', age: 'desc' }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Приоритетные переопределения в конструкторе`}),` — параметры `,c.jsx(n.code,{children:`sort`}),` и `,c.jsx(n.code,{children:`sortDir`}),` (обычные значения, `,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),` или функции-геттеры) имеют приоритет над `,c.jsx(n.code,{children:`props.sort`}),` и `,c.jsx(n.code,{children:`props.sortDir`}),`, при этом явная пустая строка `,c.jsx(n.code,{children:`''`}),` отключает сортировку без отката к `,c.jsx(n.code,{children:`props.sort`}),` (поддерживая 3-состоятельный цикл `,c.jsx(n.code,{children:`asc -> desc -> none`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Готовность к конвейеру (`,c.jsx(n.code,{children:`targetList`}),`)`]}),` — принимает статический массив, реактивный `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),` или функцию-геттер (например, `,c.jsx(n.code,{children:`() => search.list`}),`), сохраняя пустой отфильтрованный массив (`,c.jsx(n.code,{children:`[]`}),`) вместо возврата к неотфильтрованному `,c.jsx(n.code,{children:`props.list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мемоизация ссылок и неизменяемость данных`}),` — кэширует нормализованный список `,c.jsx(n.code,{children:`columns`}),` и результат `,c.jsx(n.code,{children:`sortedList`}),` в Vue `,c.jsx(n.code,{children:`computed`}),`; никогда не мутирует исходный массив вызывающей стороны.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Естественная и SSR-безопасная сортировка`}),` — делегирует сравнение `,c.jsx(n.code,{children:`sortList`}),` (`,c.jsx(n.code,{children:`Intl.Collator`}),`, обработка чисел, булевых значений, `,c.jsx(n.code,{children:`Date`}),`, размещение `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` в конце и защита путей от prototype pollution) с детерминированным выполнением в SSR без обращения к браузерным глобалам.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly columns: ComputedRef<SortColumnItem[]>`}),` — Нормализованный список активных спецификаций сортировки `,c.jsx(n.code,{children:`{ column, dir }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly sortedList: ComputedRef<T[]>`}),` — Кэшированный отсортированный (или поверхностно скопированный исходный) список элементов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует реактивное состояние сортировки для `,c.jsx(n.code,{children:`targetList`}),` (или `,c.jsx(n.code,{children:`props.list`}),`), разрешая активные колонки и направление из приоритетных аргументов конструктора или свойств `,c.jsx(n.code,{children:`props`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<SortPropsInclude<T>>`}),` — Свойства сортировки компонента (`,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`sort`}),`, `,c.jsx(n.code,{children:`sortDir`}),`, `,c.jsx(n.code,{children:`sortFunction`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetList?: SortIncludeList<T>`}),` — Необязательный приоритетный массив списка, реактивный `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),` или функция-геттер, возвращающая исходный список.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort?: SortIncludeSort`}),` — Необязательная приоритетная целевая колонка (колонки), реактивный `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),` или функция-геттер, переопределяющая `,c.jsx(n.code,{children:`props.sort`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortDir?: SortIncludeSortDir`}),` — Необязательное приоритетное направление сортировки (`,c.jsx(n.code,{children:`'asc' | 'desc'`}),`), реактивный `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),` или функция-геттер, переопределяющая `,c.jsx(n.code,{children:`props.sortDir`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SortInclude<T>`}),` — Инициализированный экземпляр помощника сортировки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(n.h3,{id:`реактивное-состояние-и-геттеры`,children:`Реактивное состояние и геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get column(): string | undefined`}),` — Возвращает основной активный ключ колонки сортировки (`,c.jsx(n.code,{children:`columns.value[0]?.column`}),`) или `,c.jsx(n.code,{children:`undefined`}),`, если сортировка неактивна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get dir(): SortDir`}),` — Возвращает основное активное направление сортировки (`,c.jsx(n.code,{children:`'asc'`}),` или `,c.jsx(n.code,{children:`'desc'`}),`), по умолчанию `,c.jsx(n.code,{children:`'asc'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSort(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если активна хотя бы одна валидная спецификация сортировки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): T[]`}),` — Возвращает мемоизированный массив `,c.jsx(n.code,{children:`sortedList.value`}),` (отсортированный при активной сортировке или неизменённую копию исходного списка).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`sortcolumn`,children:`SortColumn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | readonly string[] | Record<string, SortDir>`}),` — Одиночный ключ колонки (с необязательным префиксом `,c.jsx(n.code,{children:`-`}),`/`,c.jsx(n.code,{children:`+`}),`), массив/кортеж ключей колонок или объект-карта соответствия ключей направлениям.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortincludelist`,children:`SortIncludeList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly T[] | Readonly<Ref<readonly T[] | undefined>> | (() => readonly T[] | Readonly<Ref<readonly T[] | undefined>> | undefined)`}),` — Тип исходного списка, принимаемого параметром конструктора `,c.jsx(n.code,{children:`targetList`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortincludesort`,children:`SortIncludeSort`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`SortColumn | Readonly<Ref<SortColumn | undefined>> | (() => SortColumn | Readonly<Ref<SortColumn | undefined>> | undefined)`}),` — Тип приоритетной спецификации колонок, принимаемой параметром конструктора `,c.jsx(n.code,{children:`sort`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortincludesortdir`,children:`SortIncludeSortDir`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`SortDir | Readonly<Ref<SortDir | undefined>> | (() => SortDir | Readonly<Ref<SortDir | undefined>> | undefined)`}),` — Тип приоритетного направления сортировки, принимаемого параметром конструктора `,c.jsx(n.code,{children:`sortDir`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortpropsinclude`,children:`SortPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[]`}),` — Входной массив элементов, используемый когда `,c.jsx(n.code,{children:`targetList`}),` не передан или возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort?: SortColumn`}),` — Колонка (колонки) или путь к свойству для сортировки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortDir?: SortDir`}),` — Направление сортировки по умолчанию (`,c.jsx(n.code,{children:`'asc'`}),` или `,c.jsx(n.code,{children:`'desc'`}),`) для колонок без явного префикса `,c.jsx(n.code,{children:`-`}),`/`,c.jsx(n.code,{children:`+`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortFunction?: SortFunction<T>`}),` — Необязательная пользовательская функция сравнения `,c.jsx(n.code,{children:`(a, b, column?, dir?) => number`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`SortInclude`}),` служит базовым движком сортировки в `,c.jsx(n.code,{children:`Table`}),` (наследуется классом `,c.jsx(n.code,{children:`TableSort`}),`) и занимает центральный этап реактивного конвейера данных (`,c.jsx(n.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};