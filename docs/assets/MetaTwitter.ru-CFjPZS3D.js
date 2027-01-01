import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/MetaTwitter - Twitter Card мета-теги`}),`
`,c.jsx(n.h1,{id:`класс-metatwitter`,children:`Класс MetaTwitter`}),`
`,c.jsxs(n.p,{children:[`Наследует `,c.jsx(n.code,{children:`MetaManager`}),`. Управляет мета-тегами `,c.jsx(n.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),` — используются Twitter/X для формирования карточек при публикации ссылок.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для управления данными Twitter Card вызовите конструктор `,c.jsx(n.code,{children:`new MetaTwitter()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Наследование`}),` — расширяет `,c.jsx(n.code,{children:`MetaManager`}),`, используя стандартный атрибут `,c.jsx(n.code,{children:`name`}),` для управления тегами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандарт`}),` — предустановлен список всех основных тегов протокола `,c.jsx(n.a,{href:`https://developer.twitter.com/en/docs/twitter-for-websites/cards`,rel:`nofollow`,children:`Twitter Card`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaTwitter } from '@dxtmisha/functional-basic'

const twitter = new MetaTwitter()
`})}),`
`,c.jsx(n.h2,{id:`поддерживаемые-теги`,children:`Поддерживаемые теги`}),`
`,c.jsxs(n.p,{children:[`Удобные методы предусмотрены для `,c.jsx(n.code,{children:`twitter:card`}),`, `,c.jsx(n.code,{children:`twitter:site`}),`, `,c.jsx(n.code,{children:`twitter:creator`}),`, `,c.jsx(n.code,{children:`twitter:url`}),`, `,c.jsx(n.code,{children:`twitter:title`}),`, `,c.jsx(n.code,{children:`twitter:description`}),`, `,c.jsx(n.code,{children:`twitter:image`}),`. Остальные теги из `,c.jsx(n.code,{children:`MetaTwitterTag`}),` доступны через унаследованные `,c.jsx(n.code,{children:`get()`}),` и `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsx(n.h2,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCard(): MetaTwitterCard | ''`}),` — тип карточки (`,c.jsx(n.code,{children:`'summary'`}),`, `,c.jsx(n.code,{children:`'summary_large_image'`}),`, `,c.jsx(n.code,{children:`'app'`}),`, `,c.jsx(n.code,{children:`'player'`}),`); `,c.jsx(n.code,{children:`''`}),`, если не задан.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSite(): string`}),` — @username аккаунта сайта или бренда.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCreator(): string`}),` — @username автора контента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(): string`}),` — URL страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — заголовок карточки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — описание карточки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — URL изображения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`сеттеры`,children:`Сеттеры`}),`
`,c.jsxs(n.p,{children:[`Все сеттеры обновляют тег в DOM и возвращают `,c.jsx(n.code,{children:`this`}),` для цепочки вызовов.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCard(card: MetaTwitterCard | ''): this`}),` — тип карточки; `,c.jsx(n.code,{children:`''`}),` очищает значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSite(site: string): this`}),` — @username сайта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCreator(creator: string): this`}),` — @username автора.`]}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setTitle(title: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setDescription(description: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setImage(image: string): this`})}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaTwitter, MetaTwitterCard } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};