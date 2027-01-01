import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Meta - Управление SEO мета-тегами`}),`
`,c.jsx(n.h1,{id:`класс-meta`,children:`Класс Meta`}),`
`,c.jsxs(n.p,{children:[`Унифицированный фасад для управления всеми мета-тегами документа. Наследует `,c.jsx(n.code,{children:`MetaManager`}),` и объединяет стандартные HTML-теги, Open Graph (`,c.jsx(n.code,{children:`MetaOg`}),`) и Twitter Card (`,c.jsx(n.code,{children:`MetaTwitter`}),`) в единый интерфейс.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единая точка управления`}),` — один объект управляет `,c.jsx(n.code,{children:`<title>`}),`, мета-тегами `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`og:*`}),` и `,c.jsx(n.code,{children:`twitter:*`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация`}),` — `,c.jsx(n.code,{children:`setTitle`}),`, `,c.jsx(n.code,{children:`setImage`}),`, `,c.jsx(n.code,{children:`setCanonical`}),` и `,c.jsx(n.code,{children:`setSiteName`}),` автоматически обновляют соответствующие теги во всех трёх системах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суффикс заголовка`}),` — поддержка автоматического добавления названия сайта к заголовку страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-совместимость`}),` — метод `,c.jsx(n.code,{children:`html()`}),` генерирует полный HTML всех тегов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для создания объекта управления мета-данными вызовите конструктор `,c.jsx(n.code,{children:`new Meta()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматизация`}),` — конструктор автоматически инициализирует реестры для стандартных HTML, Open Graph и Twitter Card тегов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция`}),` — сразу создаёт внутренние экземпляры `,c.jsx(n.code,{children:`MetaOg`}),` и `,c.jsx(n.code,{children:`MetaTwitter`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Meta } from '@dxtmisha/functional-basic'

const meta = new Meta()
`})}),`
`,c.jsx(n.h2,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — заголовок страницы без суффикса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeywords(): string`}),` — мета-тег `,c.jsx(n.code,{children:`keywords`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — мета-тег `,c.jsx(n.code,{children:`description`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — URL изображения из Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCanonical(): string`}),` — канонический URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRobots(): MetaRobots`}),` — мета-тег `,c.jsx(n.code,{children:`robots`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAuthor(): string`}),` — мета-тег `,c.jsx(n.code,{children:`author`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSiteName(): string`}),` — название сайта из Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocale(): string`}),` — локаль из Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOg(): MetaOg`}),` — прямой доступ к экземпляру `,c.jsx(n.code,{children:`MetaOg`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTwitter(): MetaTwitter`}),` — прямой доступ к экземпляру `,c.jsx(n.code,{children:`MetaTwitter`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы-для-генерации-html`,children:`Методы для генерации HTML`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`html(): string`}),` — генерирует полную HTML-строку всех мета-тегов: стандартных + Open Graph + Twitter Card. Используется для SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`htmlTitle(): string`}),` — генерирует заголовок страницы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`сеттеры`,children:`Сеттеры`}),`
`,c.jsxs(n.p,{children:[`Все сеттеры возвращают `,c.jsx(n.code,{children:`this`}),` для цепочки вызовов.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTitle(title: string)`}),` — устанавливает `,c.jsx(n.code,{children:`document.title`}),` (с суффиксом), `,c.jsx(n.code,{children:`og:title`}),` и `,c.jsx(n.code,{children:`twitter:title`}),` одновременно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKeywords(keywords: string | string[])`}),` — принимает строку или массив; массив объединяется через запятую.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDescription(description: string)`}),` — устанавливает `,c.jsx(n.code,{children:`<meta name="description">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setImage(image: string)`}),` — устанавливает `,c.jsx(n.code,{children:`og:image`}),` и `,c.jsx(n.code,{children:`twitter:image`}),` одновременно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCanonical(canonical: string)`}),` — устанавливает `,c.jsx(n.code,{children:`<link rel="canonical" href="...">`}),`, `,c.jsx(n.code,{children:`og:url`}),` и `,c.jsx(n.code,{children:`twitter:url`}),` одновременно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRobots(robots: MetaRobots)`}),` — устанавливает `,c.jsx(n.code,{children:`<meta name="robots">`}),` (`,c.jsx(n.code,{children:`'index, follow'`}),`, `,c.jsx(n.code,{children:`'noindex, nofollow'`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setAuthor(author: string)`}),` — устанавливает `,c.jsx(n.code,{children:`<meta name="author">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSiteName(siteName: string)`}),` — устанавливает `,c.jsx(n.code,{children:`og:site_name`}),` и `,c.jsx(n.code,{children:`twitter:site`}),` одновременно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLocale(locale: string)`}),` — устанавливает `,c.jsx(n.code,{children:`og:locale`}),` (формат: `,c.jsx(n.code,{children:`'ru_RU'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSuffix(suffix?: string)`}),` — суффикс заголовка. `,c.jsx(n.code,{children:`setTitle('Статья')`}),` + `,c.jsx(n.code,{children:`setSuffix('Сайт')`}),` → `,c.jsx(n.code,{children:`'Статья - Сайт'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`общие-методы-записи`,children:`Общие методы записи`}),`
`,c.jsxs(n.p,{children:[`Унаследованные `,c.jsx(n.code,{children:`set()`}),` и `,c.jsx(n.code,{children:`setByList()`}),` также используют `,c.jsx(n.code,{children:`setTitle()`}),` для поля `,c.jsx(n.code,{children:`title`}),`: передавайте исходный заголовок без добавленного суффикса. Обновляются исходный текст, полный заголовок, Open Graph и Twitter Card. Последующая смена суффикса сохраняет последний записанный текст.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Meta, MetaTag } from '@dxtmisha/functional-basic'

const meta = new Meta().setSuffix('Сайт')
meta.set(MetaTag.title, 'Статья')
meta.setByList({ title: 'Новая статья' })
meta.getTitle()  // 'Новая статья'
meta.htmlTitle() // 'Новая статья - Сайт'
`})}),`
`,c.jsx(n.h2,{id:`генерация-html`,children:`Генерация HTML`}),`
`,c.jsx(n.h3,{id:`html-string`,children:c.jsx(n.code,{children:`html(): string`})}),`
`,c.jsx(n.p,{children:`Генерирует полную HTML-строку всех мета-тегов: стандартных + Open Graph + Twitter Card. Используется для SSR.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setTitle('Статья').setDescription('Описание').setImage('https://example.com/img.jpg')

const html = meta.html()
// <meta name="description" content="Описание">
// <meta property="og:title" content="Статья">
// <meta property="og:image" content="https://example.com/img.jpg">
// <meta name="twitter:title" content="Статья">
// ...
`})}),`
`,c.jsx(n.h3,{id:`htmltitle-string`,children:c.jsx(n.code,{children:`htmlTitle(): string`})}),`
`,c.jsx(n.p,{children:`Генерирует текущий заголовок (включая суффикс).`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const meta = new Meta()
meta.setSuffix('Мой Сайт').setTitle('Главная')

meta.htmlTitle() // "Главная - Мой Сайт"
`})}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Meta, MetaRobots } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};