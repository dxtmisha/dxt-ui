import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/SearchList - Продвинутое Управление Списком Поиска`}),`
`,c.jsx(n.h1,{id:`класс-searchlist`,children:`Класс SearchList`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SearchList`}),` является основной точкой входа для реализации списков с возможностью поиска. Он координирует работу хранилища данных, состояния элемента поиска, логики сопоставления и параметров конфигурации для обеспечения бесперебойного процесса поиска.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Координированный поиск`}),` — автоматически обновляет сопоставитель и регенерирует результаты при изменении поисковых значений или данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкие результаты`}),` — предоставляет метод `,c.jsx(n.code,{children:`to()`}),`, который возвращает либо весь список, либо отфильтрованные результаты с опциональной HTML-подсветкой.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Простая интеграция`}),` — простой API для установки данных, столбцов и значений поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка "Return Everything"`}),` — можно настроить на отображение всего списка с выделением совпадений или только подходящих элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизированная производительность`}),` — использует глобальную утилиту `,c.jsx(n.code,{children:`forEach`}),` для быстрой обработки, когда поиск не активен, обходя генерацию кэша для максимальной эффективности.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`SearchList(list, columns, value, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: T[] | undefined`}),` — исходный массив элементов данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns?: K`}),` — пути к свойствам для поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string`}),` — начальное значение поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptions`}),` — конфигурация поиска.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

const mockData = [
  { id: 1, name: 'Search Engine', category: 'Web' },
  { id: 2, name: 'List Manager', category: 'Utility' }
]

const search = new SearchList(mockData, ['name', 'category'], 'engine')

// Получение отфильтрованных и подсвеченных результатов
const results = search.to()
`})}),`
`,c.jsx(n.h2,{id:`управление-данными`,children:`Управление данными`}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`to()`}),` обрабатывает текущий список данных в соответствии с поисковым запросом и возвращает массив отформатированных результатов.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`SearchFormatList<T, K>`}),` — список элементов, где каждое доступное для поиска поле дополнено свойством `,c.jsx(n.code,{children:`...Search`}),`, содержащим HTML-подсветку совпадений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Поведение:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск активен`}),`: Если длина поисковой строки больше или равна `,c.jsx(n.code,{children:`limit`}),`, метод фильтрует список (если только `,c.jsx(n.code,{children:`returnEverything`}),` не равно true) и применяет теги подсветки к совпадающему тексту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск неактивен`}),`: Если поиск пуст или слишком короток, метод возвращает исходные элементы списка, отформатированные с их поисковыми свойствами, но без каких-либо выделений и с `,c.jsx(n.code,{children:`searchActive: false`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const results = search.to()

results.forEach(item => {
  if (item.searchActive) {
    console.log(\`Найдено совпадение: \${item.nameSearch}\`)
  }
})
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информационные-геттеры`,children:`Информационные (Геттеры)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getData(): SearchListData`}),` — Возвращает внутренний экземпляр управления данными.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): T[] | undefined`}),` — Возвращает исходный список данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getColumns(): K | undefined`}),` — Возвращает текущие столбцы поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): SearchListItem`}),` — Возвращает экземпляр состояния элемента поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(): string`}),` — Возвращает текущую строку поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): SearchListOptions`}),` — Возвращает экземпляр управления опциями.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setList(list: T[] | undefined): this`}),` — Устанавливает новый список данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setColumns(columns?: K): this`}),` — Устанавливает новые столбцы поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValue(value?: string): this`}),` — Устанавливает новое значение поиска и инициирует обновление сопоставителя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: SearchOptions): this`}),` — Устанавливает новые параметры поиска.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsxs(n.p,{children:[`Объект конфигурации для поведения `,c.jsx(n.code,{children:`SearchList`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — минимальная длина символов для запуска поиска (по умолчанию: `,c.jsx(n.code,{children:`2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`returnEverything?: boolean`}),` — если `,c.jsx(n.code,{children:`true`}),`, возвращает все элементы вместо фильтрации; несовпадающие элементы будут иметь `,c.jsx(n.code,{children:`searchActive: false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay?: number`}),` — задержка в миллисекундах (используется высокоуровневыми компонентами).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findExactMatch?: boolean`}),` — если `,c.jsx(n.code,{children:`true`}),`, использует режим "Точная фраза"; иначе использует "Содержит все слова".`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classSearchName?: string`}),` — пользовательский CSS класс для тегов подсветки `,c.jsx(n.code,{children:`<span />`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`searchformatitem`,children:`SearchFormatItem`}),`
`,c.jsxs(n.p,{children:[`Структура элемента, возвращаемого методом `,c.jsx(n.code,{children:`to()`}),`. Она включает в себя все исходные поля элемента данных плюс динамические поля, связанные с поиском:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key]Search: string`}),` — (Динамическое) значение соответствующего столбца, потенциально содержащее теги `,c.jsx(n.code,{children:`<span />`}),` для совпадений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchActive?: boolean`}),` — логический флаг, указывающий, соответствует ли элемент текущим критериям поиска.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`searchformatlist`,children:`SearchFormatList`}),`
`,c.jsxs(n.p,{children:[`Список отформатированных элементов поиска:
`,c.jsx(n.code,{children:`type SearchFormatList<T, K> = SearchFormatItem<T, K>[]`})]}),`
`,c.jsx(n.h3,{id:`searchitem`,children:`SearchItem`}),`
`,c.jsxs(n.p,{children:[`Общий объект, по которому можно осуществлять поиск:
`,c.jsx(n.code,{children:`type SearchItem = Record<string, any>`})]}),`
`,c.jsx(n.h3,{id:`searchlistvalue`,children:`SearchListValue`}),`
`,c.jsxs(n.p,{children:[`Значение входного списка:
`,c.jsx(n.code,{children:`type SearchListValue<T> = T[] | undefined`})]}),`
`,c.jsxs(n.p,{children:[`Меняйте список и столбцы через `,c.jsx(n.code,{children:`setList()`}),` / `,c.jsx(n.code,{children:`setColumns()`}),`: эти методы сбрасывают текстовый кеш. `,c.jsx(n.code,{children:`setValue()`}),` и `,c.jsx(n.code,{children:`setOptions()`}),` обновляют matcher; `,c.jsx(n.code,{children:`to()`}),` вычисляет результат синхронно. `,c.jsx(n.code,{children:`getValue()`}),` возвращает пустую строку для неустановленного значения. Для `,c.jsx(n.code,{children:`limit`}),` учитывается длина после `,c.jsx(n.code,{children:`trim()`}),`, но matcher получает исходный запрос. Пустой запрос не активирует поиск даже при `,c.jsx(n.code,{children:`limit: 0`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Поля `,c.jsx(n.code,{children:`...Search`}),` содержат подготовленный HTML: пользовательский текст экранирован, а теги `,c.jsx(n.code,{children:`span`}),` создаёт подсветка. Это относится и к неактивному поиску и `,c.jsx(n.code,{children:`returnEverything`}),`. Исходные поля остаются исходными данными; для HTML используйте именно подготовленные поля. В режиме всех слов действует лимит helper `,c.jsx(n.code,{children:`getSearchExp`}),`: запрос длиннее 128 символов использует `,c.jsx(n.code,{children:`/^/`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};