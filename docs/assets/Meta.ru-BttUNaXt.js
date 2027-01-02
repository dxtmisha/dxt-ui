import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Meta - Управление SEO мета-тегами`}),`
`,c.jsx(t.h1,{id:`класс-meta`,children:`Класс Meta`}),`
`,c.jsxs(t.p,{children:[`Унифицированный фасад для управления всеми мета-тегами документа. Наследует `,c.jsx(t.code,{children:`MetaManager`}),` и объединяет стандартные HTML-теги, Open Graph (`,c.jsx(t.code,{children:`MetaOg`}),`) и Twitter Card (`,c.jsx(t.code,{children:`MetaTwitter`}),`) в единый интерфейс.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единая точка управления`}),` — один объект управляет `,c.jsx(t.code,{children:`<title>`}),`, мета-тегами `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`og:*`}),` и `,c.jsx(t.code,{children:`twitter:*`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация`}),` — `,c.jsx(t.code,{children:`setTitle`}),`, `,c.jsx(t.code,{children:`setImage`}),`, `,c.jsx(t.code,{children:`setCanonical`}),` и `,c.jsx(t.code,{children:`setSiteName`}),` автоматически обновляют соответствующие теги во всех трёх системах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суффикс заголовка`}),` — поддержка автоматического добавления названия сайта к заголовку страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-совместимость`}),` — метод `,c.jsx(t.code,{children:`html()`}),` генерирует полный HTML всех тегов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для создания объекта управления мета-данными вызовите конструктор `,c.jsx(t.code,{children:`new Meta()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматизация`}),` — конструктор автоматически инициализирует реестры для стандартных HTML, Open Graph и Twitter Card тегов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция`}),` — сразу создаёт внутренние экземпляры `,c.jsx(t.code,{children:`MetaOg`}),` и `,c.jsx(t.code,{children:`MetaTwitter`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Meta } from '@dxtmisha/functional-basic'

const meta = new Meta()
`})}),`
`,c.jsx(t.h2,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — заголовок страницы без суффикса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeywords(): string`}),` — мета-тег `,c.jsx(t.code,{children:`keywords`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — мета-тег `,c.jsx(t.code,{children:`description`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — URL изображения из Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCanonical(): string`}),` — канонический URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRobots(): MetaRobots`}),` — мета-тег `,c.jsx(t.code,{children:`robots`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAuthor(): string`}),` — мета-тег `,c.jsx(t.code,{children:`author`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSiteName(): string`}),` — название сайта из Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocale(): string`}),` — локаль из Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOg(): MetaOg`}),` — прямой доступ к экземпляру `,c.jsx(t.code,{children:`MetaOg`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTwitter(): MetaTwitter`}),` — прямой доступ к экземпляру `,c.jsx(t.code,{children:`MetaTwitter`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы-для-генерации-html`,children:`Методы для генерации HTML`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`html(): string`}),` — генерирует полную HTML-строку всех мета-тегов: стандартных + Open Graph + Twitter Card. Используется для SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`htmlTitle(): string`}),` — генерирует заголовок страницы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`сеттеры`,children:`Сеттеры`}),`
`,c.jsxs(t.p,{children:[`Все сеттеры возвращают `,c.jsx(t.code,{children:`this`}),` для цепочки вызовов.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTitle(title: string)`}),` — устанавливает `,c.jsx(t.code,{children:`document.title`}),` (с суффиксом), `,c.jsx(t.code,{children:`og:title`}),` и `,c.jsx(t.code,{children:`twitter:title`}),` одновременно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKeywords(keywords: string | string[])`}),` — принимает строку или массив; массив объединяется через запятую.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDescription(description: string)`}),` — устанавливает `,c.jsx(t.code,{children:`<meta name="description">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setImage(image: string)`}),` — устанавливает `,c.jsx(t.code,{children:`og:image`}),` и `,c.jsx(t.code,{children:`twitter:image`}),` одновременно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCanonical(canonical: string)`}),` — устанавливает `,c.jsx(t.code,{children:`<link rel="canonical" href="...">`}),`, `,c.jsx(t.code,{children:`og:url`}),` и `,c.jsx(t.code,{children:`twitter:url`}),` одновременно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRobots(robots: MetaRobots)`}),` — устанавливает `,c.jsx(t.code,{children:`<meta name="robots">`}),` (`,c.jsx(t.code,{children:`'index, follow'`}),`, `,c.jsx(t.code,{children:`'noindex, nofollow'`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAuthor(author: string)`}),` — устанавливает `,c.jsx(t.code,{children:`<meta name="author">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSiteName(siteName: string)`}),` — устанавливает `,c.jsx(t.code,{children:`og:site_name`}),` и `,c.jsx(t.code,{children:`twitter:site`}),` одновременно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLocale(locale: string)`}),` — устанавливает `,c.jsx(t.code,{children:`og:locale`}),` (формат: `,c.jsx(t.code,{children:`'ru_RU'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSuffix(suffix?: string)`}),` — суффикс заголовка. `,c.jsx(t.code,{children:`setTitle('Статья')`}),` + `,c.jsx(t.code,{children:`setSuffix('Сайт')`}),` → `,c.jsx(t.code,{children:`'Статья - Сайт'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`общие-методы-записи`,children:`Общие методы записи`}),`
`,c.jsxs(t.p,{children:[`Унаследованные `,c.jsx(t.code,{children:`set()`}),` и `,c.jsx(t.code,{children:`setByList()`}),` также используют `,c.jsx(t.code,{children:`setTitle()`}),` для поля `,c.jsx(t.code,{children:`title`}),`: передавайте исходный заголовок без добавленного суффикса. Обновляются исходный текст, полный заголовок, Open Graph и Twitter Card. Последующая смена суффикса сохраняет последний записанный текст.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Meta, MetaTag } from '@dxtmisha/functional-basic'

const meta = new Meta().setSuffix('Сайт')
meta.set(MetaTag.title, 'Статья')
meta.setByList({ title: 'Новая статья' })
meta.getTitle()  // 'Новая статья'
meta.htmlTitle() // 'Новая статья - Сайт'
`})}),`
`,c.jsx(t.h2,{id:`генерация-html`,children:`Генерация HTML`}),`
`,c.jsx(t.h3,{id:`html-string`,children:c.jsx(t.code,{children:`html(): string`})}),`
`,c.jsx(t.p,{children:`Генерирует полную HTML-строку всех мета-тегов: стандартных + Open Graph + Twitter Card. Используется для SSR.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setTitle('Статья').setDescription('Описание').setImage('https://example.com/img.jpg')

const html = meta.html()
// <meta name="description" content="Описание">
// <meta property="og:title" content="Статья">
// <meta property="og:image" content="https://example.com/img.jpg">
// <meta name="twitter:title" content="Статья">
// ...
`})}),`
`,c.jsx(t.h3,{id:`htmltitle-string`,children:c.jsx(t.code,{children:`htmlTitle(): string`})}),`
`,c.jsx(t.p,{children:`Генерирует текущий заголовок (включая суффикс).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setSuffix('Мой Сайт').setTitle('Главная')

meta.htmlTitle() // "Главная - Мой Сайт"
`})}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Meta, MetaRobots } from '@dxtmisha/functional-basic'

const meta = new Meta()
meta.setSuffix('Мой Сайт')

meta
  .setTitle('Как использовать Vue 3')
  .setDescription('Подробное руководство по Vue 3')
  .setKeywords(['vue', 'javascript', 'typescript'])
  .setImage('https://example.com/images/vue.jpg')
  .setCanonical('https://example.com/articles/vue-3')
  .setRobots(MetaRobots.indexFollow)
  .setAuthor('Иван Иванов')
  .setSiteName('Мой Сайт')
  .setLocale('ru_RU')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};