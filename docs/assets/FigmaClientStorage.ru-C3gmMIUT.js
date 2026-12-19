import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma-code/Classes/FigmaClientStorage - Работа с клиентским хранилищем`}),`
`,c.jsxs(n.h1,{id:`класс-figmaclientstorage`,children:[`Класс `,c.jsx(n.code,{children:`FigmaClientStorage`})]}),`
`,c.jsxs(n.p,{children:[`Высокоуровневая обертка над API `,c.jsx(n.code,{children:`clientStorage`}),` в Figma. Предоставляет удобный интерфейс для постоянного хранения данных на машине пользователя, поддерживая кэширование, значения по умолчанию и автоматическое управление данными.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Доступ через Синглтон`}),` — Используйте `,c.jsx(n.code,{children:`getInstance()`}),`, чтобы гарантировать согласованный доступ к одному и тому же ключу хранилища из разных частей плагина.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Значения по умолчанию`}),` — Метод `,c.jsx(n.code,{children:`get()`}),` может принимать значение по умолчанию или асинхронную функцию для инициализации хранилища, если оно пустое.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка кэша`}),` — Интеграция с `,c.jsx(n.code,{children:`FigmaStorageData`}),` для управления актуальностью данных и минимизации избыточных вызовов API.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Получите экземпляр класса, используя статический метод `,c.jsx(n.code,{children:`getInstance()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaClientStorage } from '@dxtmisha/figma-code'

// Получение экземпляра для 'user-settings'
const storage = FigmaClientStorage.getInstance<object>('user-settings')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-данным`,children:`Доступ к данным`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Получает данные из хранилища. Если хранилище пустое и передано значение по умолчанию, оно будет записано и возвращено.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | (() => T | Promise<T>)`}),` — (Опционально) Значение или функция для инициализации хранилища при отсутствии данных.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — Сохраненное значение.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const theme = await storage.get('light')
`})}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsx(n.p,{children:`Обновляет данные в хранилище.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | (() => T | Promise<T>)`}),` — Новое значение или функция, возвращающая его.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — Новое установленное значение.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.set('dark')
`})}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsx(n.p,{children:`Удаляет данные, связанные с ключом хранилища.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Текущий экземпляр.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.remove()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsx(n.p,{children:`Статический метод для сброса реестра всех кэшированных экземпляров хранилища.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`FigmaClientStorage.reset()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};