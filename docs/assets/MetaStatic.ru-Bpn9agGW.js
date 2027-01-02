import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/MetaStatic - Управление мета-тегами (Static)`}),`
`,c.jsx(t.h1,{id:`класс-metastatic`,children:`Класс MetaStatic`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MetaStatic`}),` является `,c.jsx(t.strong,{children:`статической точкой входа`}),` для управления мета-тегами страницы, данными Open Graph (OG) и Twitter Card. Он представляет собой статическую обертку над глобально управляемым экземпляром `,c.jsx(t.code,{children:`Meta`}),`, предоставляя удобный синглтон-интерфейс для SEO и социальных сетей.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический интерфейс`}),` — управление заголовками, описаниями и другими данными без необходимости ручного создания экземпляров.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единое управление`}),` — автоматическая синхронизация заголовков и другой информации между стандартными мета-тегами, OG и Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция в SSR`}),` — использует `,c.jsx(t.code,{children:`ServerStorage`}),` для обеспечения изоляции данных между запросами во время рендеринга на стороне сервера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent API`}),` — поддержка цепочки вызовов (method chaining) в методах установки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`доступ`,children:`Доступ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): Meta`}),` — Возвращает базовый экземпляр класса `,c.jsx(t.code,{children:`Meta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOg(): MetaOg`}),` — Получает экземпляр `,c.jsx(t.code,{children:`MetaOg`}),` для расширенных операций с Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTwitter(): MetaTwitter`}),` — Получает экземпляр `,c.jsx(t.code,{children:`MetaTwitter`}),` для расширенных операций с Twitter Card.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`получение-getters`,children:`Получение (Getters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — Возвращает текущий заголовок (без суффикса).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — Возвращает содержимое мета-тега description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKeywords(): string`}),` — Возвращает список ключевых слов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — Возвращает URL изображения (из настроек OG).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCanonical(): string`}),` — Возвращает канонический URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRobots(): MetaRobots`}),` — Возвращает текущую директиву robots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAuthor(): string`}),` — Возвращает имя автора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSiteName(): string`}),` — Возвращает название сайта (из настроек OG).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocale(): string`}),` — Возвращает локаль (из настроек OG).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`установка-setters`,children:`Установка (Setters)`}),`
`,c.jsxs(t.p,{children:[`Все методы установки возвращают `,c.jsx(t.code,{children:`typeof MetaStatic`}),` для поддержки цепочки вызовов.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTitle(title: string): typeof MetaStatic`}),` — Устанавливает заголовок страницы и обновляет заголовки OG/Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDescription(description: string): typeof MetaStatic`}),` — Устанавливает мета-тег description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKeywords(keywords: string | string[]): typeof MetaStatic`}),` — Устанавливает ключевые слова (строка или массив).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setImage(image: string): typeof MetaStatic`}),` — Устанавливает изображение для OG и Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCanonical(canonical: string): typeof MetaStatic`}),` — Устанавливает канонический URL и обновляет URL для OG/Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRobots(robots: MetaRobots): typeof MetaStatic`}),` — Устанавливает директиву robots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAuthor(author: string): typeof MetaStatic`}),` — Устанавливает мета-тег author.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSiteName(siteName: string): typeof MetaStatic`}),` — Устанавливает название сайта для OG и Twitter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLocale(locale: string): typeof MetaStatic`}),` — Устанавливает локаль для Open Graph.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSuffix(suffix?: string): typeof MetaStatic`}),` — Устанавливает текст суффикса (например, "Мой Сайт"); разделитель `,c.jsx(t.code,{children:`-`}),` добавляется автоматически.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`вывод`,children:`Вывод`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`html(): string`}),` — Генерирует полную строку HTML-тегов для всех управляемых свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`htmlTitle(): string`}),` — Генерирует полную HTML-безопасную строку заголовка.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура`,children:`Архитектура`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`MetaStatic`}),` работает как `,c.jsx(t.strong,{children:`статический прокси`}),`. Все вызовы методов перенаправляются на внутренний экземпляр `,c.jsx(t.code,{children:`Meta`}),`, который управляется через `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h3,{id:`изоляция-запросов-ssr`,children:`Изоляция запросов (SSR)`}),`
`,c.jsxs(t.p,{children:[`Благодаря использованию `,c.jsx(t.code,{children:`ServerStorage`}),`, `,c.jsx(t.code,{children:`MetaStatic`}),` гарантирует, что при рендеринге на стороне сервера (SSR) информация одного запроса не попадет в другой. Каждый запрос получает свой изолированный контекст.`]}),`
`,c.jsxs(t.p,{children:[`Для этого требуется настроенный провайдер `,c.jsx(t.code,{children:`ServerStorage.init(...)`}),`, возвращающий хранилище активного запроса. В браузере вызовы используют один экземпляр текущего приложения. Изменение `,c.jsx(t.code,{children:`title`}),` через `,c.jsx(t.code,{children:`getItem().set()`}),` или `,c.jsx(t.code,{children:`getItem().setByList()`}),` также сохраняет согласованность заголовка и суффикса.`]}),`
`,c.jsx(t.h3,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MetaStatic } from '@dxtmisha/functional-basic';

MetaStatic
  .setSuffix('Мой Интернет Магазин')
  .setTitle('Летняя коллекция')
  .setDescription('Ознакомьтесь с нашими новинками.')
  .setImage('https://example.com/cover.jpg')
  .setLocale('ru_RU');

console.log(MetaStatic.getTitle()); // "Летняя коллекция"
document.title; // "Летняя коллекция - Мой Интернет Магазин"
console.log(MetaStatic.htmlTitle()); // "Летняя коллекция - Мой Интернет Магазин"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};