import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-code/Classes/FigmaStorage - Работа с хранилищем документа`}),`
`,c.jsxs(t.h1,{id:`класс-figmastorage`,children:[`Класс `,c.jsx(t.code,{children:`FigmaStorage`})]}),`
`,c.jsxs(t.p,{children:[`Высокоуровневая обертка над API `,c.jsx(t.code,{children:`setPluginData`}),` и `,c.jsx(t.code,{children:`getPluginData`}),` в Figma. Позволяет сохранять структурированные данные непосредственно внутри документа Figma — либо глобально (`,c.jsx(t.code,{children:`figma.root`}),`), либо с привязкой к конкретным узлам. Эти данные синхронизируются между всеми пользователями, работающими с файлом.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Привязка к узлам`}),` — Данные могут быть привязаны к любому узлу Figma (фрейму, группе и т.д.) или к корню документа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Общий доступ`}),` — В отличие от клиентского хранилища, данные плагина сохраняются внутри файла `,c.jsx(t.code,{children:`.fig`}),` и доступны всем пользователям.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление экземплярами`}),` — Класс использует внутреннее кэширование, гарантируя, что повторные вызовы для одного и того же ключа на одном узле вернут один и тот же экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая сериализация`}),` — Прозрачно обрабатывает преобразование сложных структур данных в JSON и обратно.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Доступ к экземпляру осуществляется через статические методы. Можно передать сам узел или его ID.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaStorage } from '@dxtmisha/figma-code'

// Получение экземпляра для всего документа
const globalStorage = FigmaStorage.getInstance<object>('app-settings')

// Получение экземпляра для конкретного узла по его ID
const nodeStorage = await FigmaStorage.getInstanceById<string>('element-name', '1:123')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ-к-данным`,children:`Доступ к данным`}),`
`,c.jsx(t.p,{children:`Методы для управления данными, хранящимися в документе.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(defaultValue?: T | (() => T)): T | undefined`}),` — Извлекает данные. Устанавливает значение по умолчанию, если хранилище пустое.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: T | (() => T)): T | undefined`}),` — Обновляет данные и возвращает новое значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(): this`}),` — Очищает данные плагина для указанного ключа на узле.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление-экземплярами-статические`,children:`Управление экземплярами (Статические)`}),`
`,c.jsx(t.p,{children:`Методы для получения экземпляров класса.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstance<T>(name: string, item: UiFigmaNode): FigmaStorage<T>`}),` — Возвращает экземпляр для конкретного узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstanceById<T>(name: string, id?: string): Promise<FigmaStorage<T>>`}),` — Асинхронно получает экземпляр, используя ID узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): void`}),` — Сбрасывает реестр кэшированных экземпляров хранилища.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};