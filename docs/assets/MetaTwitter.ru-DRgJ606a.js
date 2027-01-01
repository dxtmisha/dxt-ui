import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/MetaTwitter - Twitter Card мета-теги`}),`
`,c.jsx(t.h1,{id:`класс-metatwitter`,children:`Класс MetaTwitter`}),`
`,c.jsxs(t.p,{children:[`Наследует `,c.jsx(t.code,{children:`MetaManager`}),`. Управляет мета-тегами `,c.jsx(t.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),` — используются Twitter/X для формирования карточек при публикации ссылок.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для управления данными Twitter Card вызовите конструктор `,c.jsx(t.code,{children:`new MetaTwitter()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Наследование`}),` — расширяет `,c.jsx(t.code,{children:`MetaManager`}),`, используя стандартный атрибут `,c.jsx(t.code,{children:`name`}),` для управления тегами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандарт`}),` — предустановлен список всех основных тегов протокола `,c.jsx(t.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaTwitter } from '@dxtmisha/functional-basic'

const twitter = new MetaTwitter()
`})}),`
`,c.jsx(t.h2,{id:`поддерживаемые-теги`,children:`Поддерживаемые теги`}),`
`,c.jsxs(t.p,{children:[`Удобные методы предусмотрены для `,c.jsx(t.code,{children:`twitter:card`}),`, `,c.jsx(t.code,{children:`twitter:site`}),`, `,c.jsx(t.code,{children:`twitter:creator`}),`, `,c.jsx(t.code,{children:`twitter:url`}),`, `,c.jsx(t.code,{children:`twitter:title`}),`, `,c.jsx(t.code,{children:`twitter:description`}),`, `,c.jsx(t.code,{children:`twitter:image`}),`. Остальные теги из `,c.jsx(t.code,{children:`MetaTwitterTag`}),` доступны через унаследованные `,c.jsx(t.code,{children:`get()`}),` и `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsx(t.h2,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCard(): MetaTwitterCard | ''`}),` — тип карточки (`,c.jsx(t.code,{children:`'summary'`}),`, `,c.jsx(t.code,{children:`'summary_large_image'`}),`, `,c.jsx(t.code,{children:`'app'`}),`, `,c.jsx(t.code,{children:`'player'`}),`); `,c.jsx(t.code,{children:`''`}),`, если не задан.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSite(): string`}),` — @username аккаунта сайта или бренда.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCreator(): string`}),` — @username автора контента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(): string`}),` — URL страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — заголовок карточки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — описание карточки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — URL изображения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`сеттеры`,children:`Сеттеры`}),`
`,c.jsxs(t.p,{children:[`Все сеттеры обновляют тег в DOM и возвращают `,c.jsx(t.code,{children:`this`}),` для цепочки вызовов.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCard(card: MetaTwitterCard | ''): this`}),` — тип карточки; `,c.jsx(t.code,{children:`''`}),` очищает значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSite(site: string): this`}),` — @username сайта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCreator(creator: string): this`}),` — @username автора.`]}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setTitle(title: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setDescription(description: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setImage(image: string): this`})}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaTwitter, MetaTwitterCard } from '@dxtmisha/functional-basic'

const twitter = new MetaTwitter()

twitter
  .setCard(MetaTwitterCard.summaryLargeImage)
  .setSite('@mycompany')
  .setCreator('@author')
  .setTitle('Заголовок поста')
  .setDescription('Краткое описание')
  .setUrl('https://example.com/post/1')
  .setImage('https://example.com/images/preview.jpg')

// Для SSR
const html = twitter.html()
// '<meta name="twitter:card" content="summary_large_image">...'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};