import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Translate - Управление Переводами и Текстами`}),`
`,c.jsx(t.h1,{id:`класс-translate`,children:`Класс Translate`}),`
`,c.jsxs(t.p,{children:[`Статическая обертка для стандартного экземпляра класса `,c.jsx(t.code,{children:`TranslateInstance`}),`. Он управляет переводами и локализованным текстом на глобальном уровне, предоставляя инструменты для получения, кэширования и отображения контента с поддержкой шаблонов и автоматическим определением локали.`]}),`
`,c.jsxs(t.p,{children:[`Список переводов намеренно общий для всех пользователей, включая SSR-запросы. Пользователь не определяет содержимое словаря; нужный текст выбирается по локали. `,c.jsx(t.code,{children:`Translate.getItem()`}),` возвращает один общий экземпляр.`]}),`
`,c.jsx(t.h2,{id:`связь-с-translateinstance`,children:`Связь с TranslateInstance`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Translate`}),` выступает в роли глобального, предварительно настроенного интерфейса для `,c.jsx(t.code,{children:`TranslateInstance`}),`. Все статические методы вызывают соответствующие методы внутреннего экземпляра (`,c.jsx(t.code,{children:`Translate.getItem()`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Хотя `,c.jsx(t.code,{children:`Translate`}),` подходит для большинства общесистемных нужд перевода, вы можете создавать независимые среды перевода, используя `,c.jsx(t.code,{children:`TranslateInstance`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакетная загрузка`}),` — интеллектуально группирует запросы на перевод, отправляя их одним паком через 160 мс после постановки в очередь.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкие шаблоны`}),` — поддерживает позиционные маркеры `,c.jsx(t.code,{children:`%d`}),`–`,c.jsx(t.code,{children:`%v`}),` для массива и именованные ключи `,c.jsx(t.code,{children:`{key}`}),` для объекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронный и асинхронный доступ`}),` — методы для мгновенного получения текста из кэша (`,c.jsx(t.code,{children:`getSync`}),`) или получения с ожиданием загрузки (`,c.jsx(t.code,{children:`get`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Умный кэш`}),` — хранит переводы с учетом текущей локали и поддерживает фоллбэки (Местоположение > Язык > Глобально).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Класс является статическим и не требует создания экземпляра. Конфигурация применяется к глобальному экземпляру перевода.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Translate } from '@dxtmisha/functional-basic'

// Настройка URL API для глобального экземпляра
Translate.setUrl('/api/v1/translate')

// Предварительная загрузка необходимых текстов
await Translate.add(['welcome', 'auth.login'])
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config?: TranslateConfig): void`}),` — Применяет переданные настройки; пустые `,c.jsx(t.code,{children:`url`}),` и `,c.jsx(t.code,{children:`propsName`}),` игнорируются, `,c.jsx(t.code,{children:`readApi: false`}),` сохраняется.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): void`}),` — Изменяет адрес API для получения переводов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPropsName(name: string): void`}),` — Изменяет имя свойства, используемое в API-запросе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setReadApi(value: boolean): void`}),` — Включает или отключает получение переводов из API.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`получение-переводов`,children:`Получение переводов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): TranslateInstance`}),` — Возвращает глобальный экземпляр синглтона `,c.jsx(t.code,{children:`TranslateInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async get(name: string, replacement?: string[] | Record<string, string | number>): Promise<string>`}),` — Асинхронно получает текст. Если его нет в кэше и мы не на localhost, пытается загрузить его с сервера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSync(name: string, first?: boolean, replacement?: string[] | Record<string, string | number>): string`}),` — Возвращает текст из кэша. Если `,c.jsx(t.code,{children:`first`}),` равен `,c.jsx(t.code,{children:`true`}),`, вернет пробел `,c.jsx(t.code,{children:` `}),`, если текст отсутствует.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async getList<T extends TranslateCode[]>(names: T): Promise<TranslateList<T>>`}),` — Получает группу переводов (асинхронно).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListSync<T extends TranslateCode[]>(names: T, first?: boolean): TranslateList<T>`}),` — Получает группу переводов из кэша (синхронно).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`групповое-обновление`,children:`Групповое обновление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async add(names: string | string[]): Promise<void>`}),` — Добавляет несколько кодов в очередь для пакетной загрузки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addSync(data: Record<string, string>): void`}),` — Напрямую добавляет переводы в кэш.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async addNormalOrSync(data: Record<string, string>): Promise<void>`}),` — Добавляет переводы напрямую на localhost, иначе ставит их в очередь на загрузку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addSyncByLocation(data: Record<string, Record<string, string>>): void`}),` — Добавляет переводы для определенных локаций/местоположений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addSyncByFile(data: TranslateDataFile): void`}),` — Добавляет переводы из определения файла.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`статика-vs-экземпляр`,children:`Статика vs Экземпляр`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Использование`}),`: Глобальный доступ к `,c.jsx(t.code,{children:`Translate`}),` из любой точки приложения или локализованные, независимые экземпляры `,c.jsx(t.code,{children:`TranslateInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Состояние`}),`: Состояние `,c.jsx(t.code,{children:`Translate`}),` разделяется между всем приложением, тогда как `,c.jsx(t.code,{children:`TranslateInstance`}),` обеспечивает изолированное состояние для конкретных компонентов или модулей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Создание`}),`: `,c.jsx(t.code,{children:`Translate`}),` не требует создания экземпляра (статическая обертка), а `,c.jsx(t.code,{children:`TranslateInstance`}),` создается через `,c.jsx(t.code,{children:`new TranslateInstance()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`отдельные-экземпляры`,children:`Отдельные экземпляры`}),`
`,c.jsxs(t.p,{children:[`Если вам нужно управлять отдельным набором переводов (например, для конкретного подприложения или специализированного виджета), используйте `,c.jsx(t.code,{children:`TranslateInstance`}),` вместо глобального класса `,c.jsx(t.code,{children:`Translate`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { TranslateInstance, TranslateFile } from '@dxtmisha/functional-basic'

// 1. Создаем специализированный набор файлов переводов
const widgetFiles = new TranslateFile({
  'ru-RU': () => import('./locales/widget.ru-RU.json').then(module => module.default)
})

// 2. Инициализируем отдельный экземпляр перевода
const widgetTranslate = new TranslateInstance(
  '/api/widget/translate', 
  'list', 
  widgetFiles
)

// 3. Используем независимо
const label = await widgetTranslate.get('widget.welcome')
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`translatecode`,children:c.jsx(t.code,{children:`TranslateCode`})}),`
`,c.jsx(t.p,{children:`Строка (имя кода) или массив строк. Массивы используются для замены в шаблонах:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — например, `,c.jsx(t.code,{children:`'welcome'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string[]`}),` — например, `,c.jsx(t.code,{children:`['welcome', 'Гость']`})]}),`
`]}),`
`,c.jsx(t.h3,{id:`translatelist`,children:c.jsx(t.code,{children:`TranslateList`})}),`
`,c.jsx(t.p,{children:`Объект, в котором ключи — коды переводов, а значения — итоговые переведенные строки.`}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`работа-с-шаблонами`,children:`Работа с шаблонами`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// В базе: "Привет, {name}! У вас {count} уведомлений."
const text = await Translate.get('user.notifications', { name: 'Иван', count: 5 })
// Результат: "Привет, Иван! У вас 5 уведомлений."
`})}),`
`,c.jsx(t.h3,{id:`групповое-получение-списка`,children:`Групповое получение списка`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const labels = await Translate.getList([
  'home.title',
  ['home.welcome', 'Гость'], 
  'home.footer'
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};