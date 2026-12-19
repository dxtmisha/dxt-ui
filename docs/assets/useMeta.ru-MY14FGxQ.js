import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useMeta - Управление мета-тегами`}),`
`,c.jsx(n.h1,{id:`usemeta`,children:c.jsx(n.code,{children:`useMeta`})}),`
`,c.jsx(n.p,{children:`Composable для реактивного управления мета-тегами (HTML, Open Graph, Twitter Card) с автоматической синхронизацией DOM. Использует паттерн singleton — все компоненты используют одно состояние мета-тегов.`}),`
`,c.jsxs(n.p,{children:[`Для изменения значений предпочтительно использовать `,c.jsx(n.code,{children:`setTitle()`}),`, `,c.jsx(n.code,{children:`setDescription()`}),` и остальные `,c.jsx(n.code,{children:`set…`}),` методы. Прямая запись в публичные refs также поддерживается: при SSR метаданные обновляются синхронно, в браузере несколько изменений объединяются в одно обновление.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`title: Ref<string>`}),` — реактивный заголовок страницы (без суффикса).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description: Ref<string>`}),` — реактивный мета-тег description.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyword: Ref<string>`}),` — реактивный мета-тег keywords.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image: Ref<string>`}),` — реактивный URL изображения для Open Graph / Twitter Card.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`canonical: Ref<string>`}),` — реактивный канонический URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`robots: Ref<MetaRobots>`}),` — реактивная директива robots.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`author: Ref<string>`}),` — реактивный мета-тег author.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`siteName: Ref<string>`}),` — реактивное название сайта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHtmlMeta(): string`}),` — генерирует HTML-строку для всех мета-тегов (полезно для SSR).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sync(): void`}),` — синхронизирует все реактивные значения с текущим состоянием `,c.jsx(n.code,{children:`MetaStatic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(): void`}),` — обновляет значения `,c.jsx(n.code,{children:`MetaStatic`}),` текущим реактивным состоянием.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateSsr(): void`}),` — обновляет значения `,c.jsx(n.code,{children:`MetaStatic`}),`, если текущая среда — SSR (не DOM-среда).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTitle(value: string): void`}),` — устанавливает заголовок страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKeywords(value: string): void`}),` — устанавливает ключевые слова.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDescription(value: string): void`}),` — устанавливает описание страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setImage(value: string): void`}),` — устанавливает URL изображения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCanonical(value: string): void`}),` — устанавливает канонический URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRobots(value: MetaRobots): void`}),` — устанавливает директиву robots.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setAuthor(value: string): void`}),` — устанавливает автора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSiteName(value: string): void`}),` — устанавливает название сайта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSuffix(suffix: string): Meta`}),` — устанавливает суффикс для заголовка страницы и возвращает экземпляр `,c.jsx(n.code,{children:`Meta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`meta: Meta`}),` — базовый экземпляр `,c.jsx(n.code,{children:`Meta`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useMeta } from '@dxtmisha/functional'

const { setTitle, setDescription } = useMeta()

setTitle('Заголовок страницы')
setDescription('Описание моей крутой страницы')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};