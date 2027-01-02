import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useMeta - Управление мета-тегами`}),`
`,c.jsx(t.h1,{id:`usemeta`,children:c.jsx(t.code,{children:`useMeta`})}),`
`,c.jsx(t.p,{children:`Composable для реактивного управления мета-тегами (HTML, Open Graph, Twitter Card) с автоматической синхронизацией DOM. Использует паттерн singleton — все компоненты используют одно состояние мета-тегов.`}),`
`,c.jsxs(t.p,{children:[`Для изменения значений предпочтительно использовать `,c.jsx(t.code,{children:`setTitle()`}),`, `,c.jsx(t.code,{children:`setDescription()`}),` и остальные `,c.jsx(t.code,{children:`set…`}),` методы. Прямая запись в публичные refs также поддерживается: при SSR метаданные обновляются синхронно, в браузере несколько изменений объединяются в одно обновление.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`title: Ref<string>`}),` — реактивный заголовок страницы (без суффикса).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description: Ref<string>`}),` — реактивный мета-тег description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyword: Ref<string>`}),` — реактивный мета-тег keywords.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image: Ref<string>`}),` — реактивный URL изображения для Open Graph / Twitter Card.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`canonical: Ref<string>`}),` — реактивный канонический URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`robots: Ref<MetaRobots>`}),` — реактивная директива robots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`author: Ref<string>`}),` — реактивный мета-тег author.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`siteName: Ref<string>`}),` — реактивное название сайта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHtmlMeta(): string`}),` — генерирует HTML-строку для всех мета-тегов (полезно для SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sync(): void`}),` — синхронизирует все реактивные значения с текущим состоянием `,c.jsx(t.code,{children:`MetaStatic`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(): void`}),` — обновляет значения `,c.jsx(t.code,{children:`MetaStatic`}),` текущим реактивным состоянием.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateSsr(): void`}),` — обновляет значения `,c.jsx(t.code,{children:`MetaStatic`}),`, если текущая среда — SSR (не DOM-среда).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTitle(value: string): void`}),` — устанавливает заголовок страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKeywords(value: string): void`}),` — устанавливает ключевые слова.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDescription(value: string): void`}),` — устанавливает описание страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setImage(value: string): void`}),` — устанавливает URL изображения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCanonical(value: string): void`}),` — устанавливает канонический URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRobots(value: MetaRobots): void`}),` — устанавливает директиву robots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAuthor(value: string): void`}),` — устанавливает автора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSiteName(value: string): void`}),` — устанавливает название сайта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSuffix(suffix: string): Meta`}),` — устанавливает суффикс для заголовка страницы и возвращает экземпляр `,c.jsx(t.code,{children:`Meta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`meta: Meta`}),` — базовый экземпляр `,c.jsx(t.code,{children:`Meta`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useMeta } from '@dxtmisha/functional'

const { setTitle, setDescription } = useMeta()

setTitle('Заголовок страницы')
setDescription('Описание моей крутой страницы')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};