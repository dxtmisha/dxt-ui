import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma-code/Classes/FigmaFramesSelected - Управление выбранными фреймами`}),`
`,c.jsxs(n.h1,{id:`класс-figmaframesselected`,children:[`Класс `,c.jsx(n.code,{children:`FigmaFramesSelected`})]}),`
`,c.jsx(n.p,{children:`Статический утилитарный класс для управления списком идентификаторов фреймов, выбранных пользователем в контексте плагина. Он обеспечивает сохранение данных с использованием хранилища Figma и синхронизацию состояния между логикой плагина и пользовательским интерфейсом.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Постоянство данных`}),` — Список выбранных ID сохраняется через `,c.jsx(n.code,{children:`FigmaStorage`}),`, что позволяет сохранять выборку между сессиями работы плагина.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Двусторонняя синхронизация`}),` — Метод `,c.jsx(n.code,{children:`send()`}),` инициализирует слушателей сообщений из UI, обеспечивая бесшовное обновление списка выбора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Эффективное кэширование`}),` — Использует внутренний кэш для мгновенного доступа к списку без частого обращения к хранилищу.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Поскольку это статический класс, создание экземпляра не требуется. Как правило, достаточно вызвать настройку связи в основном файле плагина.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaFramesSelected } from '@dxtmisha/figma-code'

// Настройка слушателей для сообщений из UI
FigmaFramesSelected.send()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление-выборкой`,children:`Управление выборкой`}),`
`,c.jsx(n.p,{children:`Методы для взаимодействия с текущим списком идентификаторов выбранных фреймов.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(id: string): boolean`}),` — Проверяет, находится ли конкретный ID фрейма в списке выбора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string[]`}),` — Получает текущий список выбранных ID (использует кэш).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(id: string): void`}),` — Добавляет ID фрейма в список и сохраняет изменения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(id: string): void`}),` — Удаляет ID фрейма из списка и сохраняет изменения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Сбрасывает кэшированный список выбранных фреймов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggle(id: string, selected: boolean): void`}),` — Добавляет или удаляет ID в зависимости от флага `,c.jsx(n.code,{children:`selected`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`связь`,children:`Связь`}),`
`,c.jsx(n.p,{children:`Методы для синхронизации состояния с интерфейсом.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`send(): void`}),` — Настраивает слушателей `,c.jsx(n.code,{children:`FigmaPluginMessenger`}),` для обработки обновлений выборки из UI.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};