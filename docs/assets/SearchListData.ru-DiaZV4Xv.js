import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/SearchListData - Управление Данными Поиска`}),`
`,c.jsx(t.h1,{id:`класс-searchlistdata`,children:`Класс SearchListData`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`SearchListData`}),` управляет исходным списком данных и связанным с ним кэшем поиска. Он отвечает за форматирование элементов, извлечение значений из вложенных путей и применение тегов выделения к совпадающим строкам.`]}),`
`,c.jsxs(t.p,{children:[`Поля с суффиксом `,c.jsx(t.code,{children:`Search`}),` содержат HTML-представление: исходный текст экранируется, а совпадения оборачиваются в собственные `,c.jsx(t.code,{children:`span`}),`. Это относится и к строкам без выделения. Исходные поля объекта сохраняют свои значения. Выводите `,c.jsx(t.code,{children:`*Search`}),` как подготовленный HTML; для обычной текстовой интерполяции используйте исходное поле, чтобы не кодировать текст повторно.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отложенная инициализация (Lazy)`}),` — реализует генерацию кэша по требованию, гарантируя, что затраты производительности происходят только при активном выполнении поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование поиска`}),` — генерирует плоское строковое представление указанных столбцов для каждого элемента для быстрого поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка вложенных путей`}),` — возможность извлекать данные из глубоких структур объектов (например, `,c.jsx(t.code,{children:`'user.profile.name'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое выделение`}),` — оборачивает совпадающие части строки в HTML-теги для визуальной обратной связи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Форматирование CamelCase`}),` — преобразует пути столбцов в удобные имена свойств (например, `,c.jsx(t.code,{children:`'user.name'`}),` превращается в `,c.jsx(t.code,{children:`'userNameSearch'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`SearchListData(list, columns, item, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: T[] | undefined`}),` — исходный массив элементов данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns: K | undefined`}),` — массив путей к свойствам для поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: SearchListItem`}),` — состояние элемента поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: SearchListOptions`}),` — параметры конфигурации.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListData, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions()
const item = new SearchListItem('alice', options)
const data = new SearchListData(
  [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }],
  ['name'],
  item,
  options
)

const results = data.forEach((originalItem, value) => {
  return data.toFormatItem(originalItem, true)
})
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Проверяет, инициализированы ли и список, и столбцы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isList(): boolean`}),` — Проверяет, предоставлен ли исходный список.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): T[] | undefined`}),` — Возвращает исходный список данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getColumns(): K | undefined`}),` — Возвращает текущие столбцы поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findCacheItem(item: T)`}),` — Находит кэшированное значение поиска для конкретного исходного элемента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setList(list: T[] | undefined): this`}),` — Обновляет список данных и регенерирует кэш.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setColumns(columns?: string[]): this`}),` — Обновляет столбцы поиска и регенерирует кэш.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`обработка`,children:`Обработка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toFormatItem(item: T, selection: boolean): object`}),` — Преобразует исходный элемент в отформатированный с тегами выделения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`forEach(callback: Function): Array`}),` — Перебирает кэш и возвращает список элементов, отформатированных через callback.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`формирование-кэша`,children:`Формирование кэша`}),`
`,c.jsx(t.p,{children:`Система поиска использует стратегию отложенной инициализации (lazy initialization) для оптимизации производительности при работе с большими списками:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация по требованию`}),`: Кэш не создается при создании экземпляра класса. Вместо этого он формируется только в тот момент, когда операция поиска запрашивает его в первый раз.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инвалидация кэша`}),`: Вызов `,c.jsx(t.code,{children:`setList()`}),` или `,c.jsx(t.code,{children:`setColumns()`}),` автоматически сбрасывает существующий кэш. Он будет незаметно перестроен при следующем поиске.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Плоское представление`}),`: Для создания кэша класс проходит по исходному списку и извлекает значения из указанных `,c.jsx(t.code,{children:`columns`}),` (включая глубокие пути). Эти значения преобразуются в строки и объединяются в одну длинную строку, разделенную пробелами. Эта объединенная строка сохраняется в `,c.jsx(t.code,{children:`SearchCacheItem.value`}),` и используется во всех последующих высокоскоростных проверках регулярными выражениями. Такой подход полностью исключает сложный обход объектов во время активного набора текста пользователем.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`searchcacheitem`,children:`SearchCacheItem`}),`
`,c.jsx(t.p,{children:`Объект, представляющий отдельный элемент в кэше поиска:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: T`}),` — ссылка на исходный элемент данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — плоское строковое представление доступных для поиска столбцов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`searchcache`,children:`SearchCache`}),`
`,c.jsxs(t.p,{children:[`Коллекция объектов `,c.jsx(t.code,{children:`SearchCacheItem`}),`, используемая для эффективного поиска:
`,c.jsx(t.code,{children:`type SearchCache<T> = SearchCacheItem<T>[]`})]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};