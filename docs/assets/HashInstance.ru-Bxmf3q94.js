import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/HashInstance - Экземпляр URL Hash`}),`
`,c.jsx(n.h1,{id:`класс-hashinstance`,children:`Класс HashInstance`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`HashInstance`}),` — это основной класс, реализующий логику управления данными в URL-хэше. Он обеспечивает хранение состояния, механизмы подписки на изменения и синхронизацию с браузерным API.`]}),`
`,c.jsxs(n.p,{children:[`Вы можете использовать этот класс напрямую, если вам требуется изолированное управление хэшем, отличное от глобального состояния `,c.jsx(n.code,{children:`Hash`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изолированное состояние`}),` — Хранит свой набор переменных хэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка цепочки вызовов`}),` — Большинство методов возвращают `,c.jsx(n.code,{children:`this`}),`, позволяя писать компактный код.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая синхронизация`}),` — При инициализации считывает данные из URL и подписывается на событие `,c.jsx(n.code,{children:`hashchange`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-совместимость`}),` — В серверном окружении не обращается к браузерным API.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для создания экземпляра используйте конструктор `,c.jsx(n.code,{children:`HashInstance()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { HashInstance } from '@dxtmisha/functional-basic'

const myHash = new HashInstance()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`чтение-и-запись`,children:`Чтение и запись`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Возвращает значение переменной. Если её нет, устанавливает `,c.jsx(n.code,{children:`defaultValue`}),` и возвращает его.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — Обновляет значение переменной и синхронизирует URL.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`При изменении хэша сохраняется существующее `,c.jsx(n.code,{children:`history.state`}),`: запись параметров не удаляет состояние текущей записи истории, например данные маршрутизатора.`]}),`
`,c.jsxs(n.p,{children:[`Ошибки URI-декодирования передаются в `,c.jsx(n.code,{children:`ErrorCenter`}),` как `,c.jsx(n.code,{children:`transformation/error`}),`, при этом сохраняется исходный ключ или значение. Ошибки `,c.jsx(n.code,{children:`history.replaceState`}),` передаются как `,c.jsx(n.code,{children:`storage/error`}),`; локальное состояние остаётся доступным, а блокировка записи снимается через 120 мс.`]}),`
`,c.jsx(n.h3,{id:`наблюдение-watchers`,children:`Наблюдение (Watchers)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — Добавляет обработчик изменения переменной.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — Удаляет обработчик.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Перед вызовом наблюдателей новое состояние уже опубликовано: `,c.jsx(n.code,{children:`get()`}),` внутри callback читает новые значения, а синхронная запись через `,c.jsx(n.code,{children:`set()`}),` сохраняется в актуальном состоянии.`]}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reload(): this`}),` — Обновляет внутреннее состояние из текущего URL-хэша. Первый вызов выполняет полную инициализацию данных и слушателя; повторные вызовы обновляют данные без повторного подключения слушателя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — Уничтожает экземпляр, очищает таймеры и удаляет слушатели событий окна.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`использование-изолированного-экземпляра`,children:`Использование изолированного экземпляра`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const searchHash = new HashInstance()

// Подписка
searchHash.addWatch('query', (q) => {
  console.log('Поиск:', q)
})

// Установка значения (обновит URL)
searchHash.set('query', 'smartphones')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};