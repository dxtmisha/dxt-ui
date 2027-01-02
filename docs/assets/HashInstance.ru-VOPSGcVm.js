import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/HashInstance - Экземпляр URL Hash`}),`
`,c.jsx(t.h1,{id:`класс-hashinstance`,children:`Класс HashInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`HashInstance`}),` — это основной класс, реализующий логику управления данными в URL-хэше. Он обеспечивает хранение состояния, механизмы подписки на изменения и синхронизацию с браузерным API.`]}),`
`,c.jsxs(t.p,{children:[`Вы можете использовать этот класс напрямую, если вам требуется изолированное управление хэшем, отличное от глобального состояния `,c.jsx(t.code,{children:`Hash`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изолированное состояние`}),` — Хранит свой набор переменных хэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка цепочки вызовов`}),` — Большинство методов возвращают `,c.jsx(t.code,{children:`this`}),`, позволяя писать компактный код.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая синхронизация`}),` — При инициализации считывает данные из URL и подписывается на событие `,c.jsx(t.code,{children:`hashchange`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-совместимость`}),` — В серверном окружении не обращается к браузерным API.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для создания экземпляра используйте конструктор `,c.jsx(t.code,{children:`HashInstance()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { HashInstance } from '@dxtmisha/functional-basic'

const myHash = new HashInstance()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`чтение-и-запись`,children:`Чтение и запись`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Возвращает значение переменной. Если её нет, устанавливает `,c.jsx(t.code,{children:`defaultValue`}),` и возвращает его.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — Обновляет значение переменной и синхронизирует URL.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`При изменении хэша сохраняется существующее `,c.jsx(t.code,{children:`history.state`}),`: запись параметров не удаляет состояние текущей записи истории, например данные маршрутизатора.`]}),`
`,c.jsxs(t.p,{children:[`Ошибки URI-декодирования передаются в `,c.jsx(t.code,{children:`ErrorCenter`}),` как `,c.jsx(t.code,{children:`transformation/error`}),`, при этом сохраняется исходный ключ или значение. Ошибки `,c.jsx(t.code,{children:`history.replaceState`}),` передаются как `,c.jsx(t.code,{children:`storage/error`}),`; локальное состояние остаётся доступным, а блокировка записи снимается через 120 мс.`]}),`
`,c.jsx(t.h3,{id:`наблюдение-watchers`,children:`Наблюдение (Watchers)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — Добавляет обработчик изменения переменной.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — Удаляет обработчик.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Перед вызовом наблюдателей новое состояние уже опубликовано: `,c.jsx(t.code,{children:`get()`}),` внутри callback читает новые значения, а синхронная запись через `,c.jsx(t.code,{children:`set()`}),` сохраняется в актуальном состоянии.`]}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reload(): this`}),` — Обновляет внутреннее состояние из текущего URL-хэша. Первый вызов выполняет полную инициализацию данных и слушателя; повторные вызовы обновляют данные без повторного подключения слушателя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Уничтожает экземпляр, очищает таймеры и удаляет слушатели событий окна.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`использование-изолированного-экземпляра`,children:`Использование изолированного экземпляра`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const searchHash = new HashInstance()

// Подписка
searchHash.addWatch('query', (q) => {
  console.log('Поиск:', q)
})

// Установка значения (обновит URL)
searchHash.set('query', 'smartphones')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};