import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma-code/Classes/FigmaStorage - Работа с хранилищем документа`}),`
`,c.jsxs(n.h1,{id:`класс-figmastorage`,children:[`Класс `,c.jsx(n.code,{children:`FigmaStorage`})]}),`
`,c.jsxs(n.p,{children:[`Высокоуровневая обертка над API `,c.jsx(n.code,{children:`setPluginData`}),` и `,c.jsx(n.code,{children:`getPluginData`}),` в Figma. Позволяет сохранять структурированные данные непосредственно внутри документа Figma — либо глобально (`,c.jsx(n.code,{children:`figma.root`}),`), либо с привязкой к конкретным узлам. Эти данные синхронизируются между всеми пользователями, работающими с файлом.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Привязка к узлам`}),` — Данные могут быть привязаны к любому узлу Figma (фрейму, группе и т.д.) или к корню документа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Общий доступ`}),` — В отличие от клиентского хранилища, данные плагина сохраняются внутри файла `,c.jsx(n.code,{children:`.fig`}),` и доступны всем пользователям.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление экземплярами`}),` — Класс использует внутреннее кэширование, гарантируя, что повторные вызовы для одного и того же ключа на одном узле вернут один и тот же экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая сериализация`}),` — Прозрачно обрабатывает преобразование сложных структур данных в JSON и обратно.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Доступ к экземпляру осуществляется через статические методы. Можно передать сам узел или его ID.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaStorage } from '@dxtmisha/figma-code'

// Получение экземпляра для всего документа
const globalStorage = FigmaStorage.getInstance<object>('app-settings')

// Получение экземпляра для конкретного узла по его ID
const nodeStorage = await FigmaStorage.getInstanceById<string>('element-name', '1:123')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-данным`,children:`Доступ к данным`}),`
`,c.jsx(n.p,{children:`Методы для управления данными, хранящимися в документе.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(defaultValue?: T | (() => T)): T | undefined`}),` — Извлекает данные. Устанавливает значение по умолчанию, если хранилище пустое.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: T | (() => T)): T | undefined`}),` — Обновляет данные и возвращает новое значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(): this`}),` — Очищает данные плагина для указанного ключа на узле.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление-экземплярами-статические`,children:`Управление экземплярами (Статические)`}),`
`,c.jsx(n.p,{children:`Методы для получения экземпляров класса.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstance<T>(name: string, item: UiFigmaNode): FigmaStorage<T>`}),` — Возвращает экземпляр для конкретного узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstanceById<T>(name: string, id?: string): Promise<FigmaStorage<T>>`}),` — Асинхронно получает экземпляр, используя ID узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): void`}),` — Сбрасывает реестр кэшированных экземпляров хранилища.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};