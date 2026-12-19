import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma-code/Classes/FigmaTopLevelFrames - Управление фреймами верхнего уровня`}),`
`,c.jsxs(n.h1,{id:`класс-figmatoplevelframes`,children:[`Класс `,c.jsx(n.code,{children:`FigmaTopLevelFrames`})]}),`
`,c.jsx(n.p,{children:`Статический утилитарный класс для управления и синхронизации списка фреймов и секций верхнего уровня на текущей странице Figma. Он форматирует узлы в упрощенный список для отображения в интерфейсе плагина.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая генерация списка`}),` — Автоматически определяет фреймы и секции, находящиеся в корне текущей страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Визуальные данные`}),` — Экспортирует скриншоты в формате JPG для каждого фрейма, обеспечивая визуальный предпросмотр в UI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция сообщений`}),` — Метод `,c.jsx(n.code,{children:`send()`}),` настраивает слушателей для автоматического ответа на запросы списка фреймов из UI.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Поскольку это статический класс, создание экземпляра не требуется. Как правило, достаточно вызвать настройку связи в основном файле плагина.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaTopLevelFrames } from '@dxtmisha/figma-code'

// Настройка слушателя для запросов из UI
FigmaTopLevelFrames.send()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(): Promise<UiFigmaFramesList>`}),` — Извлекает, форматирует и кэширует список фреймов верхнего уровня.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): void`}),` — Сбрасывает кэшированный список фреймов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`связь`,children:`Связь`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static send(): void`}),` — Инициализирует слушателей `,c.jsx(n.code,{children:`FigmaPluginMessenger`}),` для обработки запросов списка фреймов из UI.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(n.h4,{id:`uifigmaframeslist`,children:c.jsx(n.code,{children:`UiFigmaFramesList`})}),`
`,c.jsx(n.p,{children:`Массив объектов, представляющих фреймы верхнего уровня.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Имя фрейма.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Уникальный ID фрейма.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image: Uint8Array | string`}),` — Экспортированный скриншот фрейма в формате JPG.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};