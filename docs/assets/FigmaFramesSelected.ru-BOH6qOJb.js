import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-code/Classes/FigmaFramesSelected - Управление выбранными фреймами`}),`
`,c.jsxs(t.h1,{id:`класс-figmaframesselected`,children:[`Класс `,c.jsx(t.code,{children:`FigmaFramesSelected`})]}),`
`,c.jsx(t.p,{children:`Статический утилитарный класс для управления списком идентификаторов фреймов, выбранных пользователем в контексте плагина. Он обеспечивает сохранение данных с использованием хранилища Figma и синхронизацию состояния между логикой плагина и пользовательским интерфейсом.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Постоянство данных`}),` — Список выбранных ID сохраняется через `,c.jsx(t.code,{children:`FigmaStorage`}),`, что позволяет сохранять выборку между сессиями работы плагина.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Двусторонняя синхронизация`}),` — Метод `,c.jsx(t.code,{children:`send()`}),` инициализирует слушателей сообщений из UI, обеспечивая бесшовное обновление списка выбора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Эффективное кэширование`}),` — Использует внутренний кэш для мгновенного доступа к списку без частого обращения к хранилищу.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Поскольку это статический класс, создание экземпляра не требуется. Как правило, достаточно вызвать настройку связи в основном файле плагина.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaFramesSelected } from '@dxtmisha/figma-code'

// Настройка слушателей для сообщений из UI
FigmaFramesSelected.send()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление-выборкой`,children:`Управление выборкой`}),`
`,c.jsx(t.p,{children:`Методы для взаимодействия с текущим списком идентификаторов выбранных фреймов.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: string): boolean`}),` — Проверяет, находится ли конкретный ID фрейма в списке выбора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string[]`}),` — Получает текущий список выбранных ID (использует кэш).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(id: string): void`}),` — Добавляет ID фрейма в список и сохраняет изменения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: string): void`}),` — Удаляет ID фрейма из списка и сохраняет изменения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Сбрасывает кэшированный список выбранных фреймов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toggle(id: string, selected: boolean): void`}),` — Добавляет или удаляет ID в зависимости от флага `,c.jsx(t.code,{children:`selected`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`связь`,children:`Связь`}),`
`,c.jsx(t.p,{children:`Методы для синхронизации состояния с интерфейсом.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`send(): void`}),` — Настраивает слушателей `,c.jsx(t.code,{children:`FigmaPluginMessenger`}),` для обработки обновлений выборки из UI.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};