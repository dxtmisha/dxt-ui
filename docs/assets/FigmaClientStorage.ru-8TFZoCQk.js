import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-code/Classes/FigmaClientStorage - Работа с клиентским хранилищем`}),`
`,c.jsxs(t.h1,{id:`класс-figmaclientstorage`,children:[`Класс `,c.jsx(t.code,{children:`FigmaClientStorage`})]}),`
`,c.jsxs(t.p,{children:[`Высокоуровневая обертка над API `,c.jsx(t.code,{children:`clientStorage`}),` в Figma. Предоставляет удобный интерфейс для постоянного хранения данных на машине пользователя, поддерживая кэширование, значения по умолчанию и автоматическое управление данными.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Доступ через Синглтон`}),` — Используйте `,c.jsx(t.code,{children:`getInstance()`}),`, чтобы гарантировать согласованный доступ к одному и тому же ключу хранилища из разных частей плагина.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Значения по умолчанию`}),` — Метод `,c.jsx(t.code,{children:`get()`}),` может принимать значение по умолчанию или асинхронную функцию для инициализации хранилища, если оно пустое.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка кэша`}),` — Интеграция с `,c.jsx(t.code,{children:`FigmaStorageData`}),` для управления актуальностью данных и минимизации избыточных вызовов API.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Получите экземпляр класса, используя статический метод `,c.jsx(t.code,{children:`getInstance()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaClientStorage } from '@dxtmisha/figma-code'

// Получение экземпляра для 'user-settings'
const storage = FigmaClientStorage.getInstance<object>('user-settings')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-данным`,children:`Доступ к данным`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Получает данные из хранилища. Если хранилище пустое и передано значение по умолчанию, оно будет записано и возвращено.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | (() => T | Promise<T>)`}),` — (Опционально) Значение или функция для инициализации хранилища при отсутствии данных.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — Сохраненное значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const theme = await storage.get('light')
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsx(t.p,{children:`Обновляет данные в хранилище.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | (() => T | Promise<T>)`}),` — Новое значение или функция, возвращающая его.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — Новое установленное значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.set('dark')
`})}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsx(t.p,{children:`Удаляет данные, связанные с ключом хранилища.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Текущий экземпляр.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.remove()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsx(t.p,{children:`Статический метод для сброса реестра всех кэшированных экземпляров хранилища.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`FigmaClientStorage.reset()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};