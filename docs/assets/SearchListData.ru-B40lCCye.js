import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/SearchListData - Управление Данными Поиска`}),`
`,c.jsx(n.h1,{id:`класс-searchlistdata`,children:`Класс SearchListData`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SearchListData`}),` управляет исходным списком данных и связанным с ним кэшем поиска. Он отвечает за форматирование элементов, извлечение значений из вложенных путей и применение тегов выделения к совпадающим строкам.`]}),`
`,c.jsxs(n.p,{children:[`Поля с суффиксом `,c.jsx(n.code,{children:`Search`}),` содержат HTML-представление: исходный текст экранируется, а совпадения оборачиваются в собственные `,c.jsx(n.code,{children:`span`}),`. Это относится и к строкам без выделения. Исходные поля объекта сохраняют свои значения. Выводите `,c.jsx(n.code,{children:`*Search`}),` как подготовленный HTML; для обычной текстовой интерполяции используйте исходное поле, чтобы не кодировать текст повторно.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отложенная инициализация (Lazy)`}),` — реализует генерацию кэша по требованию, гарантируя, что затраты производительности происходят только при активном выполнении поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование поиска`}),` — генерирует плоское строковое представление указанных столбцов для каждого элемента для быстрого поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка вложенных путей`}),` — возможность извлекать данные из глубоких структур объектов (например, `,c.jsx(n.code,{children:`'user.profile.name'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое выделение`}),` — оборачивает совпадающие части строки в HTML-теги для визуальной обратной связи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Форматирование CamelCase`}),` — преобразует пути столбцов в удобные имена свойств (например, `,c.jsx(n.code,{children:`'user.name'`}),` превращается в `,c.jsx(n.code,{children:`'userNameSearch'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`SearchListData(list, columns, item, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: T[] | undefined`}),` — исходный массив элементов данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns: K | undefined`}),` — массив путей к свойствам для поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: SearchListItem`}),` — состояние элемента поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: SearchListOptions`}),` — параметры конфигурации.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListData, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Проверяет, инициализированы ли и список, и столбцы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isList(): boolean`}),` — Проверяет, предоставлен ли исходный список.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): T[] | undefined`}),` — Возвращает исходный список данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getColumns(): K | undefined`}),` — Возвращает текущие столбцы поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findCacheItem(item: T)`}),` — Находит кэшированное значение поиска для конкретного исходного элемента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setList(list: T[] | undefined): this`}),` — Обновляет список данных и регенерирует кэш.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setColumns(columns?: string[]): this`}),` — Обновляет столбцы поиска и регенерирует кэш.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обработка`,children:`Обработка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toFormatItem(item: T, selection: boolean): object`}),` — Преобразует исходный элемент в отформатированный с тегами выделения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`forEach(callback: Function): Array`}),` — Перебирает кэш и возвращает список элементов, отформатированных через callback.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`формирование-кэша`,children:`Формирование кэша`}),`
`,c.jsx(n.p,{children:`Система поиска использует стратегию отложенной инициализации (lazy initialization) для оптимизации производительности при работе с большими списками:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация по требованию`}),`: Кэш не создается при создании экземпляра класса. Вместо этого он формируется только в тот момент, когда операция поиска запрашивает его в первый раз.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инвалидация кэша`}),`: Вызов `,c.jsx(n.code,{children:`setList()`}),` или `,c.jsx(n.code,{children:`setColumns()`}),` автоматически сбрасывает существующий кэш. Он будет незаметно перестроен при следующем поиске.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Плоское представление`}),`: Для создания кэша класс проходит по исходному списку и извлекает значения из указанных `,c.jsx(n.code,{children:`columns`}),` (включая глубокие пути). Эти значения преобразуются в строки и объединяются в одну длинную строку, разделенную пробелами. Эта объединенная строка сохраняется в `,c.jsx(n.code,{children:`SearchCacheItem.value`}),` и используется во всех последующих высокоскоростных проверках регулярными выражениями. Такой подход полностью исключает сложный обход объектов во время активного набора текста пользователем.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`searchcacheitem`,children:`SearchCacheItem`}),`
`,c.jsx(n.p,{children:`Объект, представляющий отдельный элемент в кэше поиска:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: T`}),` — ссылка на исходный элемент данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — плоское строковое представление доступных для поиска столбцов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`searchcache`,children:`SearchCache`}),`
`,c.jsxs(n.p,{children:[`Коллекция объектов `,c.jsx(n.code,{children:`SearchCacheItem`}),`, используемая для эффективного поиска:
`,c.jsx(n.code,{children:`type SearchCache<T> = SearchCacheItem<T>[]`})]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};