import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/MetaOg - Open Graph мета-теги`}),`
`,c.jsx(t.h1,{id:`класс-metaog`,children:`Класс MetaOg`}),`
`,c.jsxs(t.p,{children:[`Наследует `,c.jsx(t.code,{children:`MetaManager`}),`. Управляет мета-тегами протокола `,c.jsx(t.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),` — используются социальными сетями (VK, Facebook и др.) для формирования превью ссылок.`]}),`
`,c.jsxs(t.p,{children:[`Атрибут мета-тегов — `,c.jsx(t.code,{children:`property`}),` (а не `,c.jsx(t.code,{children:`name`}),`), что соответствует стандарту Open Graph.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для управления данными Open Graph вызовите конструктор `,c.jsx(t.code,{children:`new MetaOg()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Наследование`}),` — расширяет `,c.jsx(t.code,{children:`MetaManager`}),`, используя атрибут `,c.jsx(t.code,{children:`property`}),` для управления тегами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандарт`}),` — предустановлен список всех основных тегов протокола `,c.jsx(t.a,{href:`https://ogp.me/`,rel:`nofollow`,children:`Open Graph`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaOg } from '@dxtmisha/functional-basic'

const og = new MetaOg()
`})}),`
`,c.jsx(t.h2,{id:`поддерживаемые-теги`,children:`Поддерживаемые теги`}),`
`,c.jsxs(t.p,{children:[`Удобные методы предусмотрены для `,c.jsx(t.code,{children:`og:title`}),`, `,c.jsx(t.code,{children:`og:type`}),`, `,c.jsx(t.code,{children:`og:url`}),`, `,c.jsx(t.code,{children:`og:image`}),`, `,c.jsx(t.code,{children:`og:description`}),`, `,c.jsx(t.code,{children:`og:locale`}),`, `,c.jsx(t.code,{children:`og:site_name`}),`. Остальные теги из `,c.jsx(t.code,{children:`MetaOpenGraphTag`}),` доступны через унаследованные `,c.jsx(t.code,{children:`get()`}),` и `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsx(t.h2,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTitle(): string`}),` — заголовок страницы для превью.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getType(): MetaOpenGraphType | ''`}),` — тип контента (например: `,c.jsx(t.code,{children:`'website'`}),`, `,c.jsx(t.code,{children:`'article'`}),`); `,c.jsx(t.code,{children:`''`}),`, если не задан.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(): string`}),` — канонический URL страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImage(): string`}),` — URL изображения для превью.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string`}),` — описание страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocale(): string`}),` — локаль в формате `,c.jsx(t.code,{children:`en_US`}),`, `,c.jsx(t.code,{children:`ru_RU`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSiteName(): string`}),` — название сайта.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`сеттеры`,children:`Сеттеры`}),`
`,c.jsxs(t.p,{children:[`Все сеттеры обновляют соответствующий тег в DOM и возвращают `,c.jsx(t.code,{children:`this`}),` для цепочки вызовов.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setTitle(title: string): this`})}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setType(type: MetaOpenGraphType | ''): this`}),` — тип: `,c.jsx(t.code,{children:`'website'`}),`, `,c.jsx(t.code,{children:`'article'`}),`, `,c.jsx(t.code,{children:`'book'`}),`, `,c.jsx(t.code,{children:`'music.song'`}),` и другие; `,c.jsx(t.code,{children:`''`}),` очищает значение.`]}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setUrl(url: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setImage(url: string): this`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setDescription(description: string): this`})}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLocale(locale: string): this`}),` — формат: `,c.jsx(t.code,{children:`'ru_RU'`}),`, `,c.jsx(t.code,{children:`'en_US'`}),`.`]}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`setSiteName(siteName: string): this`})}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { MetaOg, MetaOpenGraphType } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};