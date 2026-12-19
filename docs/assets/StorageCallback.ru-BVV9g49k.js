import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/StorageCallback - Обратные вызовы хранилища`}),`
`,c.jsx(n.h1,{id:`класс-storagecallback`,children:`Класс StorageCallback`}),`
`,c.jsx(n.p,{children:`Вспомогательный класс для управления группами функций обратного вызова, связанных с конкретными ключами хранилища. Он позволяет нескольким компонентам или функциям реагировать на изменения или триггеры хранилища согласованно и асинхронно.`}),`
`,c.jsx(n.h2,{id:`основные-особенности`,children:`Основные особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Именованные экземпляры`}),` — реализует паттерн, похожий на синглтон, где экземпляры извлекаются по имени и группе, гарантируя, что разные части приложения используют один и тот же список обратных вызовов для одного и того же ресурса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разделение по группам`}),` — позволяет разделять списки обратных вызовов по группам (например, 'main', 'global', 'local'), предотвращая конфликты имен между различными модулями.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Асинхронное выполнение`}),` — поддерживает асинхронные обратные вызовы и выполняет их последовательно в процессе вызова `,c.jsx(n.code,{children:`run`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отслеживание состояния загрузки`}),` — предоставляет встроенный флаг `,c.jsx(n.code,{children:`loading`}),`, который автоматически переключается во время фазы выполнения обратных вызовов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`StorageCallback(name, group)`}),` или используйте статический метод `,c.jsx(n.code,{children:`getInstance(name, group)`}),`.`]}),`
`,c.jsx(n.h3,{id:`ограничения-типов-generics`,children:`Ограничения типов (Generics)`}),`
`,c.jsx(n.p,{children:`Для обеспечения строгой типизации класс поддерживает следующие параметры:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T = unknown`}),` — тип данных, передаваемых в обратные вызовы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Callback = (value: T) => void | Promise<void>`}),` — структура функции обратного вызова.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — уникальный идентификатор для записи в хранилище.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string = 'main'`}),` — необязательная категория для предотвращения конфликтов имен.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StorageCallback } from '@dxtmisha/functional-basic'

// 1. Простая инициализация (группа по умолчанию 'main')
const storage = new StorageCallback('user-data')

// 2. Использование статического метода getInstance
const sharedStorage = StorageCallback.getInstance('settings', 'global')

// 3. Использование generic-типов для строгой типизации
const numberStorage = new StorageCallback<number>('counter')
numberStorage.addCallback((value) => console.log(value + 1))
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — возвращает имя экземпляра хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLoading(): boolean`}),` — возвращает текущее состояние загрузки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLoading(): boolean`}),` — возвращает текущее состояние загрузки (аналог `,c.jsx(n.code,{children:`isLoading`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: Callback, isOnce?: boolean): this`}),` — добавляет новую регистрацию. При `,c.jsx(n.code,{children:`isOnce: true`}),` она потребляется перед первым вызовом, в том числе при пересекающихся или вложенных `,c.jsx(n.code,{children:`run()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: Callback): this`}),` — удаляет конкретный обратный вызов из списка.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление-процессом-control`,children:`Управление процессом (Control)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`preparation(): this`}),` — подготавливает состояние перед выполнением (устанавливает `,c.jsx(n.code,{children:`loading`}),` в `,c.jsx(n.code,{children:`true`}),`). Используется вручную при запуске асинхронных операций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`run(value: T): Promise<this>`}),` — последовательно выполняет snapshot обратных вызовов с переданным значением. После обработки устанавливает `,c.jsx(n.code,{children:`loading`}),` в `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Каждая одноразовая регистрация потребляется отдельно: новая регистрация той же функции и её постоянная подписка сохраняются. Callback, добавленный во время `,c.jsx(n.code,{children:`run()`}),`, попадёт в следующий snapshot. `,c.jsx(n.code,{children:`removeCallback()`}),` удаляет все регистрации указанной функции. Последовательность обеспечивается внутри одного `,c.jsx(n.code,{children:`run()`}),`; разные запуски могут пересекаться. `,c.jsx(n.code,{children:`loading`}),` задаётся вручную через `,c.jsx(n.code,{children:`preparation()`}),` и сбрасывается после завершения каждого `,c.jsx(n.code,{children:`run()`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(n.h3,{id:`ручное-управление-состоянием-загрузки`,children:`Ручное управление состоянием загрузки`}),`
`,c.jsxs(n.p,{children:[`Если данные загружаются асинхронно из внешнего источника (например, Figma storage), вы можете управлять состоянием `,c.jsx(n.code,{children:`loading`}),` вручную.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const storage = new StorageCallback('figma-data')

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
`,c.jsx(n.h3,{id:`одноразовый-обратный-вызов`,children:`Одноразовый обратный вызов`}),`
`,c.jsxs(n.p,{children:[`Если вам нужно, чтобы функция сработала только один раз (например, для начальной загрузки данных), используйте флаг `,c.jsx(n.code,{children:`isOnce`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const storage = new StorageCallback('initial-data')

storage.addCallback((data) => {
  console.log('Выполнено один раз:', data)
}, true)

await storage.run('update 1') // 'Выполнено один раз: update 1'
await storage.run('update 2') // (ничего не выводится, callback удален)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};