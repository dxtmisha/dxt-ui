import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/MetaOg - Open Graph мета-теги`}),`
`,c.jsx(n.h1,{id:`класс-metaog`,children:`Класс MetaOg`}),`
`,c.jsxs(n.p,{children:[`Наследует `,c.jsx(n.code,{children:`MetaManager`}),`. Управляет мета-тегами протокола `,c.jsx(n.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),` — используются социальными сетями (VK, Facebook и др.) для формирования превью ссылок.`]}),`
`,c.jsxs(n.p,{children:[`Атрибут мета-тегов — `,c.jsx(n.code,{children:`property`}),` (а не `,c.jsx(n.code,{children:`name`}),`), что соответствует стандарту Open Graph.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для управления данными Open Graph вызовите конструктор `,c.jsx(n.code,{children:`new MetaOg()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Наследование`}),` — расширяет `,c.jsx(n.code,{children:`MetaManager`}),`, используя атрибут `,c.jsx(n.code,{children:`property`}),` для управления тегами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандарт`}),` — предустановлен список всех основных тегов протокола `,c.jsx(n.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaOg } from '@dxtmisha/functional-basic'

const og = new MetaOg()
`})}),`
`,c.jsx(n.h2,{id:`поддерживаемые-теги`,children:`Поддерживаемые теги`}),`
`,c.jsxs(n.p,{children:[`Удобные методы предусмотрены для `,c.jsx(n.code,{children:`og:title`}),`, `,c.jsx(n.code,{children:`og:type`}),`, `,c.jsx(n.code,{children:`og:url`}),`, `,c.jsx(n.code,{children:`og:image`}),`, `,c.jsx(n.code,{children:`og:description`}),`, `,c.jsx(n.code,{children:`og:locale`}),`, `,c.jsx(n.code,{children:`og:site_name`}),`. Остальные теги из `,c.jsx(n.code,{children:`MetaOpenGraphTag`}),` доступны через унаследованные `,c.jsx(n.code,{children:`get()`}),` и `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsx(n.h2,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTitle(): string`}),` — заголовок страницы для превью.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getType(): MetaOpenGraphType | ''`}),` — тип контента (например: `,c.jsx(n.code,{children:`'website'`}),`, `,c.jsx(n.code,{children:`'article'`}),`); `,c.jsx(n.code,{children:`''`}),`, если не задан.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUrl(): string`}),` — канонический URL страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImage(): string`}),` — URL изображения для превью.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescription(): string`}),` — описание страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocale(): string`}),` — локаль в формате `,c.jsx(n.code,{children:`en_US`}),`, `,c.jsx(n.code,{children:`ru_RU`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSiteName(): string`}),` — название сайта.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`сеттеры`,children:`Сеттеры`}),`
`,c.jsxs(n.p,{children:[`Все сеттеры обновляют соответствующий тег в DOM и возвращают `,c.jsx(n.code,{children:`this`}),` для цепочки вызовов.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setTitle(title: string): this`})}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setType(type: MetaOpenGraphType | ''): this`}),` — тип: `,c.jsx(n.code,{children:`'website'`}),`, `,c.jsx(n.code,{children:`'article'`}),`, `,c.jsx(n.code,{children:`'book'`}),`, `,c.jsx(n.code,{children:`'music.song'`}),` и другие; `,c.jsx(n.code,{children:`''`}),` очищает значение.`]}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setImage(url: string): this`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setDescription(description: string): this`})}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLocale(locale: string): this`}),` — формат: `,c.jsx(n.code,{children:`'ru_RU'`}),`, `,c.jsx(n.code,{children:`'en_US'`}),`.`]}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`setSiteName(siteName: string): this`})}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { MetaOg, MetaOpenGraphType } from '@dxtmisha/functional-basic'

const og = new MetaOg()

og
  .setTitle('Моя статья')
  .setType(MetaOpenGraphType.article)
  .setUrl('https://example.com/article/1')
  .setImage('https://example.com/images/cover.jpg')
  .setDescription('Описание моей статьи')
  .setLocale('ru_RU')
  .setSiteName('Мой сайт')

// Для SSR
const html = og.html()
// '<meta property="og:title" content="Моя статья">...'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};