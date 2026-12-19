import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/MetaStatic - Управление мета-тегами (Static)`}),`
`,c.jsx(n.h1,{id:`класс-metastatic`,children:`Класс MetaStatic`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MetaStatic`}),` является `,c.jsx(n.strong,{children:`статической точкой входа`}),` для управления мета-тегами страницы, данными Open Graph (OG) и Twitter Card. Он представляет собой статическую обертку над глобально управляемым экземпляром `,c.jsx(n.code,{children:`Meta`}),`, предоставляя удобный синглтон-интерфейс для SEO и социальных сетей.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический интерфейс`}),` — управление заголовками, описаниями и другими данными без необходимости ручного создания экземпляров.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единое управление`}),` — автоматическая синхронизация заголовков и другой информации между стандартными мета-тегами, OG и Twitter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция в SSR`}),` — использует `,c.jsx(n.code,{children:`ServerStorage`}),` для обеспечения изоляции данных между запросами во время рендеринга на стороне сервера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent API`}),` — поддержка цепочки вызовов (method chaining) в методах установки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ`,children:`Доступ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): Meta`}),` — Возвращает базовый экземпляр класса `,c.jsx(n.code,{children:`Meta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOg(): MetaOg`}),` — Получает экземпляр `,c.jsx(n.code,{children:`MetaOg`}),` для расширенных операций с Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTwitter(): MetaTwitter`}),` — Получает экземпляр `,c.jsx(n.code,{children:`MetaTwitter`}),` для расширенных операций с Twitter Card.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`получение-getters`,children:`Получение (Getters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — Возвращает текущий заголовок (без суффикса).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — Возвращает содержимое мета-тега description.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKeywords(): string`}),` — Возвращает список ключевых слов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — Возвращает URL изображения (из настроек OG).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCanonical(): string`}),` — Возвращает канонический URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRobots(): MetaRobots`}),` — Возвращает текущую директиву robots.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAuthor(): string`}),` — Возвращает имя автора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSiteName(): string`}),` — Возвращает название сайта (из настроек OG).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocale(): string`}),` — Возвращает локаль (из настроек OG).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`установка-setters`,children:`Установка (Setters)`}),`
`,c.jsxs(n.p,{children:[`Все методы установки возвращают `,c.jsx(n.code,{children:`typeof MetaStatic`}),` для поддержки цепочки вызовов.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTitle(title: string): typeof MetaStatic`}),` — Устанавливает заголовок страницы и обновляет заголовки OG/Twitter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDescription(description: string): typeof MetaStatic`}),` — Устанавливает мета-тег description.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKeywords(keywords: string | string[]): typeof MetaStatic`}),` — Устанавливает ключевые слова (строка или массив).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setImage(image: string): typeof MetaStatic`}),` — Устанавливает изображение для OG и Twitter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCanonical(canonical: string): typeof MetaStatic`}),` — Устанавливает канонический URL и обновляет URL для OG/Twitter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setRobots(robots: MetaRobots): typeof MetaStatic`}),` — Устанавливает директиву robots.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setAuthor(author: string): typeof MetaStatic`}),` — Устанавливает мета-тег author.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSiteName(siteName: string): typeof MetaStatic`}),` — Устанавливает название сайта для OG и Twitter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLocale(locale: string): typeof MetaStatic`}),` — Устанавливает локаль для Open Graph.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSuffix(suffix?: string): typeof MetaStatic`}),` — Устанавливает текст суффикса (например, "Мой Сайт"); разделитель `,c.jsx(n.code,{children:`-`}),` добавляется автоматически.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`вывод`,children:`Вывод`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`html(): string`}),` — Генерирует полную строку HTML-тегов для всех управляемых свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`htmlTitle(): string`}),` — Генерирует полную HTML-безопасную строку заголовка.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура`,children:`Архитектура`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`MetaStatic`}),` работает как `,c.jsx(n.strong,{children:`статический прокси`}),`. Все вызовы методов перенаправляются на внутренний экземпляр `,c.jsx(n.code,{children:`Meta`}),`, который управляется через `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h3,{id:`изоляция-запросов-ssr`,children:`Изоляция запросов (SSR)`}),`
`,c.jsxs(n.p,{children:[`Благодаря использованию `,c.jsx(n.code,{children:`ServerStorage`}),`, `,c.jsx(n.code,{children:`MetaStatic`}),` гарантирует, что при рендеринге на стороне сервера (SSR) информация одного запроса не попадет в другой. Каждый запрос получает свой изолированный контекст.`]}),`
`,c.jsxs(n.p,{children:[`Для этого требуется настроенный провайдер `,c.jsx(n.code,{children:`ServerStorage.init(...)`}),`, возвращающий хранилище активного запроса. В браузере вызовы используют один экземпляр текущего приложения. Изменение `,c.jsx(n.code,{children:`title`}),` через `,c.jsx(n.code,{children:`getItem().set()`}),` или `,c.jsx(n.code,{children:`getItem().setByList()`}),` также сохраняет согласованность заголовка и суффикса.`]}),`
`,c.jsx(n.h3,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MetaStatic } from '@dxtmisha/functional-basic';

MetaStatic
  .setSuffix('Мой Интернет Магазин')
  .setTitle('Летняя коллекция')
  .setDescription('Ознакомьтесь с нашими новинками.')
  .setImage('https://example.com/cover.jpg')
  .setLocale('ru_RU');

console.log(MetaStatic.getTitle()); // "Летняя коллекция"
document.title; // "Летняя коллекция - Мой Интернет Магазин"
console.log(MetaStatic.htmlTitle()); // "Летняя коллекция - Мой Интернет Магазин"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};