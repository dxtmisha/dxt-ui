import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/PaginationInclude - Помощник клиентской пагинации списка`}),`
`,c.jsx(t.h1,{id:`класс-paginationinclude`,children:`Класс PaginationInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PaginationInclude<T = unknown>`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` инкапсулирует реактивную логику клиентской пагинации — вычисляет целочисленный лимит строк (`,c.jsx(t.code,{children:`rows`}),`), максимальное число страниц (`,c.jsx(t.code,{children:`max`}),`), текущую страницу в допустимых границах (`,c.jsx(t.code,{children:`page`}),`) и мемоизированный срез списка (`,c.jsx(t.code,{children:`list`}),`) из `,c.jsx(t.code,{children:`props.list`}),` или связанного источника `,c.jsx(t.code,{children:`targetList`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Цепочка обработки через `,c.jsx(t.code,{children:`targetList`})]}),` — принимает статический массив или реактивный коллбэк (например, `,c.jsx(t.code,{children:`() => sort.getList()`}),` или `,c.jsx(t.code,{children:`() => search.list`}),`), сохраняя пустой отфильтрованный массив (`,c.jsx(t.code,{children:`[]`}),`) без ошибочного отката к исходному `,c.jsx(t.code,{children:`props.list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мемоизация и стабильность ссылки среза`}),` — кэширует результат нарезки в Vue `,c.jsx(t.code,{children:`computed`}),` (`,c.jsx(t.code,{children:`listComputed`}),`), исключая лишние вызовы `,c.jsx(t.code,{children:`.slice()`}),` и обеспечивая неизменность ссылки массива при повторных чтениях без изменения входных данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная целочисленная нормализация границ`}),` — разбирает числовые и строковые `,c.jsx(t.code,{children:`page`}),`/`,c.jsx(t.code,{children:`rows`}),` через `,c.jsx(t.code,{children:`toNumberPositive`}),` с отбрасыванием дробной части (`,c.jsx(t.code,{children:`Math.floor`}),`), ограничивает `,c.jsx(t.code,{children:`page`}),` диапазоном `,c.jsx(t.code,{children:`[1, max]`}),` и корректно отключает пагинацию при `,c.jsx(t.code,{children:`rows <= 0`}),`, `,c.jsx(t.code,{children:`NaN`}),` или `,c.jsx(t.code,{children:`Infinity`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Гибкие пропсы `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — поддерживает обычные/реактивные объекты, Vue `,c.jsx(t.code,{children:`Ref`}),` и функции-геттеры без нарушения обратной совместимости.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Неизменяемость данных и SSR-изоморфизм`}),` — не мутирует исходный массив вызывающей стороны и детерминированно работает при серверном рендеринге без обращения к API браузера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует реактивное состояние пагинации, связанное с `,c.jsx(t.code,{children:`props`}),` и необязательным переопределяющим источником `,c.jsx(t.code,{children:`targetList`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Readonly<PaginationPropsInclude<T>>>`}),` — Свойства пагинации (обычный/реактивный объект, `,c.jsx(t.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetList?: T[] | (() => T[] | undefined)`}),` — Необязательный переопределяющий массив списка или реактивный геттер (например, результат поиска/сортировки).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`PaginationInclude<T>`}),` — Инициализированный экземпляр помощника пагинации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PaginationInclude } from '@dxtmisha/constructor'

const pagination = new PaginationInclude(
  props,
  () => sort.getList()
)
`})}),`
`,c.jsx(t.h3,{id:`реактивные-геттеры`,children:`Реактивные геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get list(): T[]`}),` — Возвращает мемоизированный срез элементов для текущих `,c.jsx(t.code,{children:`page`}),` и `,c.jsx(t.code,{children:`rows`}),`, либо полный исходный список, если `,c.jsx(t.code,{children:`rows === 0`}),` или `,c.jsx(t.code,{children:`sourceList.length <= rows`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get max(): number`}),` — Возвращает общее число доступных страниц (`,c.jsx(t.code,{children:`Math.ceil(sourceList.length / rows)`}),` при `,c.jsx(t.code,{children:`rows > 0`}),` и непустом списке; иначе `,c.jsx(t.code,{children:`1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get page(): number`}),` — Возвращает целочисленный номер текущей страницы, ограниченный диапазоном `,c.jsx(t.code,{children:`[1, max]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get rows(): number`}),` — Возвращает целочисленное количество строк на странице или `,c.jsx(t.code,{children:`0`}),`, если пагинация отключена.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`paginationpropsinclude`,children:`PaginationPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[]`}),` — Входной массив элементов, используемый, если `,c.jsx(t.code,{children:`targetList`}),` не передан или возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`page?: number | string`}),` — Запрошенный номер страницы с 1 (по умолчанию `,c.jsx(t.code,{children:`1`}),`, округляется вниз и ограничивается `,c.jsx(t.code,{children:`[1, max]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rows?: number | string`}),` — Запрошенное количество элементов на странице (`,c.jsx(t.code,{children:`0`}),` или неположительные значения отображают весь список).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PaginationInclude`}),` подключается на финальном этапе реактивного конвейера данных в `,c.jsx(t.code,{children:`Table`}),` (`,c.jsx(t.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, isFilled } from '@dxtmisha/functional'
import { PaginationInclude, type TableRowItem } from '@dxtmisha/constructor'

export class CustomTable extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    pagination: {
      item: PaginationInclude,
      canCreate: () => isFilled(this.props.list),
      parameters: () => [
        this.props,
        () => this.i('sort').getList()
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};