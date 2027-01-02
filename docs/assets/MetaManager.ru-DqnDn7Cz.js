import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/MetaManager - Управление мета-тегами`}),`
`,c.jsx(t.h1,{id:`класс-metamanager`,children:`Класс MetaManager`}),`
`,c.jsx(t.p,{children:`Базовый generic-класс для синхронизации мета-тегов HTML-документа. Читает существующие теги из DOM при инициализации и обеспечивает единый интерфейс для их чтения и записи.`}),`
`,c.jsxs(t.p,{children:[`Класс является родительским для `,c.jsx(t.code,{children:`MetaOg`}),`, `,c.jsx(t.code,{children:`MetaTwitter`}),` и `,c.jsx(t.code,{children:`Meta`}),`.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс может использоваться напрямую через `,c.jsx(t.code,{children:`new MetaManager(listMeta, isProperty)`}),` или служить базовым классом для наследников (`,c.jsx(t.code,{children:`MetaOg`}),`, `,c.jsx(t.code,{children:`MetaTwitter`}),`, `,c.jsx(t.code,{children:`Meta`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listMeta: T`}),` — список имён мета-тегов, которыми будет управлять менеджер.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isProperty?: boolean`}),` — определяет используемый атрибут: `,c.jsx(t.code,{children:`true`}),` для `,c.jsx(t.code,{children:`property`}),` (Open Graph), `,c.jsx(t.code,{children:`false`}),` для `,c.jsx(t.code,{children:`name`}),` (стандартные теги). По умолчанию: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MetaManager } from '@dxtmisha/functional-basic'

// Пример расширения
class MyMeta extends MetaManager<string[]> {
  constructor() {
    super(['description', 'keywords'])
  }
}

const myMeta = new MyMeta()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(name): string`}),` — возвращает содержимое тега по имени. Если не установлен — `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItems(): MetaList<T>`}),` — возвращает объект со всеми тегами: `,c.jsx(t.code,{children:`{ [name]: content }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListMeta(): T`}),` — возвращает список имён управляемых тегов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(name, content): this`}),` — устанавливает тег в DOM (создаёт если нет). Поддерживает цепочку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByList(metaList): this`}),` — устанавливает несколько тегов из объекта. Поддерживает цепочку.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`генерация-html`,children:`Генерация HTML`}),`
`,c.jsx(t.h3,{id:`html-string`,children:c.jsx(t.code,{children:`html(): string`})}),`
`,c.jsxs(t.p,{children:[`Генерирует HTML-строку для всех управляемых тегов с заполненным `,c.jsx(t.code,{children:`content`}),` (экранируя атрибуты через `,c.jsx(t.code,{children:`encodeAttribute`}),`, а для `,c.jsx(t.code,{children:`canonical`}),` формируя `,c.jsx(t.code,{children:`<link rel="canonical" href="...">`}),`). Используется для SSR.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`manager.set('description', 'Моё описание').set('keywords', 'vue, typescript')

manager.html()
// '<meta name="description" content="Моё описание"><meta name="keywords" content="vue, typescript">'
`})}),`
`,c.jsx(t.h3,{id:`protected-tohtmltitletitle-string-string`,children:c.jsx(t.code,{children:`protected toHtmlTitle(title: string): string`})}),`
`,c.jsxs(t.p,{children:[`Защищённый метод для безопасного экранирования спецсимволов HTML (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`&`}),`) в тексте заголовка через `,c.jsx(t.code,{children:`encodeLiteAttribute`}),` с сохранением кавычек.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};