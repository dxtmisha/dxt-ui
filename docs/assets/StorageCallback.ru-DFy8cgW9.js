import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/StorageCallback - Обратные вызовы хранилища`}),`
`,c.jsx(t.h1,{id:`класс-storagecallback`,children:`Класс StorageCallback`}),`
`,c.jsx(t.p,{children:`Вспомогательный класс для управления группами функций обратного вызова, связанных с конкретными ключами хранилища. Он позволяет нескольким компонентам или функциям реагировать на изменения или триггеры хранилища согласованно и асинхронно.`}),`
`,c.jsx(t.h2,{id:`основные-особенности`,children:`Основные особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Именованные экземпляры`}),` — реализует паттерн, похожий на синглтон, где экземпляры извлекаются по имени и группе, гарантируя, что разные части приложения используют один и тот же список обратных вызовов для одного и того же ресурса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разделение по группам`}),` — позволяет разделять списки обратных вызовов по группам (например, 'main', 'global', 'local'), предотвращая конфликты имен между различными модулями.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Асинхронное выполнение`}),` — поддерживает асинхронные обратные вызовы и выполняет их последовательно в процессе вызова `,c.jsx(t.code,{children:`run`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отслеживание состояния загрузки`}),` — предоставляет встроенный флаг `,c.jsx(t.code,{children:`loading`}),`, который автоматически переключается во время фазы выполнения обратных вызовов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`StorageCallback(name, group)`}),` или используйте статический метод `,c.jsx(t.code,{children:`getInstance(name, group)`}),`.`]}),`
`,c.jsx(t.h3,{id:`ограничения-типов-generics`,children:`Ограничения типов (Generics)`}),`
`,c.jsx(t.p,{children:`Для обеспечения строгой типизации класс поддерживает следующие параметры:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T = unknown`}),` — тип данных, передаваемых в обратные вызовы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Callback = (value: T) => void | Promise<void>`}),` — структура функции обратного вызова.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — уникальный идентификатор для записи в хранилище.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string = 'main'`}),` — необязательная категория для предотвращения конфликтов имен.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { StorageCallback } from '@dxtmisha/functional-basic'

// 1. Простая инициализация (группа по умолчанию 'main')
const storage = new StorageCallback('user-data')

// 2. Использование статического метода getInstance
const sharedStorage = StorageCallback.getInstance('settings', 'global')

// 3. Использование generic-типов для строгой типизации
const numberStorage = new StorageCallback<number>('counter')
numberStorage.addCallback((value) => console.log(value + 1))
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — возвращает имя экземпляра хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLoading(): boolean`}),` — возвращает текущее состояние загрузки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLoading(): boolean`}),` — возвращает текущее состояние загрузки (аналог `,c.jsx(t.code,{children:`isLoading`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: Callback, isOnce?: boolean): this`}),` — добавляет новую регистрацию. При `,c.jsx(t.code,{children:`isOnce: true`}),` она потребляется перед первым вызовом, в том числе при пересекающихся или вложенных `,c.jsx(t.code,{children:`run()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: Callback): this`}),` — удаляет конкретный обратный вызов из списка.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление-процессом-control`,children:`Управление процессом (Control)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparation(): this`}),` — подготавливает состояние перед выполнением (устанавливает `,c.jsx(t.code,{children:`loading`}),` в `,c.jsx(t.code,{children:`true`}),`). Используется вручную при запуске асинхронных операций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`run(value: T): Promise<this>`}),` — последовательно выполняет snapshot обратных вызовов с переданным значением. После обработки устанавливает `,c.jsx(t.code,{children:`loading`}),` в `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Каждая одноразовая регистрация потребляется отдельно: новая регистрация той же функции и её постоянная подписка сохраняются. Callback, добавленный во время `,c.jsx(t.code,{children:`run()`}),`, попадёт в следующий snapshot. `,c.jsx(t.code,{children:`removeCallback()`}),` удаляет все регистрации указанной функции. Последовательность обеспечивается внутри одного `,c.jsx(t.code,{children:`run()`}),`; разные запуски могут пересекаться. `,c.jsx(t.code,{children:`loading`}),` задаётся вручную через `,c.jsx(t.code,{children:`preparation()`}),` и сбрасывается после завершения каждого `,c.jsx(t.code,{children:`run()`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(t.h3,{id:`ручное-управление-состоянием-загрузки`,children:`Ручное управление состоянием загрузки`}),`
`,c.jsxs(t.p,{children:[`Если данные загружаются асинхронно из внешнего источника (например, Figma storage), вы можете управлять состоянием `,c.jsx(t.code,{children:`loading`}),` вручную.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const storage = new StorageCallback('figma-data')

// 1. Проверяем, не идет ли уже загрузка
if (!storage.isLoading()) {
  // 2. Устанавливаем состояние загрузки
  storage.preparation()
  
  // 3. Запрашиваем данные
  fetchFromFigma((data) => {
    // 4. Выполняем колбэки (run сбросит loading в false)
    storage.run(data)
  })
}
`})}),`
`,c.jsx(t.h3,{id:`одноразовый-обратный-вызов`,children:`Одноразовый обратный вызов`}),`
`,c.jsxs(t.p,{children:[`Если вам нужно, чтобы функция сработала только один раз (например, для начальной загрузки данных), используйте флаг `,c.jsx(t.code,{children:`isOnce`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const storage = new StorageCallback('initial-data')

storage.addCallback((data) => {
  console.log('Выполнено один раз:', data)
}, true)

await storage.run('update 1') // 'Выполнено один раз: update 1'
await storage.run('update 2') // (ничего не выводится, callback удален)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};