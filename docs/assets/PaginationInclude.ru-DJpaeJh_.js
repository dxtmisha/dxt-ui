import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/PaginationInclude - Помощник клиентской пагинации списка`}),`
`,c.jsx(n.h1,{id:`класс-paginationinclude`,children:`Класс PaginationInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PaginationInclude<T = unknown>`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` инкапсулирует реактивную логику клиентской пагинации — вычисляет целочисленный лимит строк (`,c.jsx(n.code,{children:`rows`}),`), максимальное число страниц (`,c.jsx(n.code,{children:`max`}),`), текущую страницу в допустимых границах (`,c.jsx(n.code,{children:`page`}),`) и мемоизированный срез списка (`,c.jsx(n.code,{children:`list`}),`) из `,c.jsx(n.code,{children:`props.list`}),` или связанного источника `,c.jsx(n.code,{children:`targetList`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Цепочка обработки через `,c.jsx(n.code,{children:`targetList`})]}),` — принимает статический массив или реактивный коллбэк (например, `,c.jsx(n.code,{children:`() => sort.getList()`}),` или `,c.jsx(n.code,{children:`() => search.list`}),`), сохраняя пустой отфильтрованный массив (`,c.jsx(n.code,{children:`[]`}),`) без ошибочного отката к исходному `,c.jsx(n.code,{children:`props.list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мемоизация и стабильность ссылки среза`}),` — кэширует результат нарезки в Vue `,c.jsx(n.code,{children:`computed`}),` (`,c.jsx(n.code,{children:`listComputed`}),`), исключая лишние вызовы `,c.jsx(n.code,{children:`.slice()`}),` и обеспечивая неизменность ссылки массива при повторных чтениях без изменения входных данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная целочисленная нормализация границ`}),` — разбирает числовые и строковые `,c.jsx(n.code,{children:`page`}),`/`,c.jsx(n.code,{children:`rows`}),` через `,c.jsx(n.code,{children:`toNumberPositive`}),` с отбрасыванием дробной части (`,c.jsx(n.code,{children:`Math.floor`}),`), ограничивает `,c.jsx(n.code,{children:`page`}),` диапазоном `,c.jsx(n.code,{children:`[1, max]`}),` и корректно отключает пагинацию при `,c.jsx(n.code,{children:`rows <= 0`}),`, `,c.jsx(n.code,{children:`NaN`}),` или `,c.jsx(n.code,{children:`Infinity`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Гибкие пропсы `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — поддерживает обычные/реактивные объекты, Vue `,c.jsx(n.code,{children:`Ref`}),` и функции-геттеры без нарушения обратной совместимости.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Неизменяемость данных и SSR-изоморфизм`}),` — не мутирует исходный массив вызывающей стороны и детерминированно работает при серверном рендеринге без обращения к API браузера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует реактивное состояние пагинации, связанное с `,c.jsx(n.code,{children:`props`}),` и необязательным переопределяющим источником `,c.jsx(n.code,{children:`targetList`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Readonly<PaginationPropsInclude<T>>>`}),` — Свойства пагинации (обычный/реактивный объект, `,c.jsx(n.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetList?: T[] | (() => T[] | undefined)`}),` — Необязательный переопределяющий массив списка или реактивный геттер (например, результат поиска/сортировки).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`PaginationInclude<T>`}),` — Инициализированный экземпляр помощника пагинации.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PaginationInclude } from '@dxtmisha/constructor'

const pagination = new PaginationInclude(
  props,
  () => sort.getList()
)
`})}),`
`,c.jsx(n.h3,{id:`реактивные-геттеры`,children:`Реактивные геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get list(): T[]`}),` — Возвращает мемоизированный срез элементов для текущих `,c.jsx(n.code,{children:`page`}),` и `,c.jsx(n.code,{children:`rows`}),`, либо полный исходный список, если `,c.jsx(n.code,{children:`rows === 0`}),` или `,c.jsx(n.code,{children:`sourceList.length <= rows`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get max(): number`}),` — Возвращает общее число доступных страниц (`,c.jsx(n.code,{children:`Math.ceil(sourceList.length / rows)`}),` при `,c.jsx(n.code,{children:`rows > 0`}),` и непустом списке; иначе `,c.jsx(n.code,{children:`1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get page(): number`}),` — Возвращает целочисленный номер текущей страницы, ограниченный диапазоном `,c.jsx(n.code,{children:`[1, max]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get rows(): number`}),` — Возвращает целочисленное количество строк на странице или `,c.jsx(n.code,{children:`0`}),`, если пагинация отключена.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`paginationpropsinclude`,children:`PaginationPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[]`}),` — Входной массив элементов, используемый, если `,c.jsx(n.code,{children:`targetList`}),` не передан или возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`page?: number | string`}),` — Запрошенный номер страницы с 1 (по умолчанию `,c.jsx(n.code,{children:`1`}),`, округляется вниз и ограничивается `,c.jsx(n.code,{children:`[1, max]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rows?: number | string`}),` — Запрошенное количество элементов на странице (`,c.jsx(n.code,{children:`0`}),` или неположительные значения отображают весь список).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PaginationInclude`}),` подключается на финальном этапе реактивного конвейера данных в `,c.jsx(n.code,{children:`Table`}),` (`,c.jsx(n.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, isFilled } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};