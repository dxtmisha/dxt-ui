import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/MetaManager - Управление мета-тегами`}),`
`,c.jsx(n.h1,{id:`класс-metamanager`,children:`Класс MetaManager`}),`
`,c.jsx(n.p,{children:`Базовый generic-класс для синхронизации мета-тегов HTML-документа. Читает существующие теги из DOM при инициализации и обеспечивает единый интерфейс для их чтения и записи.`}),`
`,c.jsxs(n.p,{children:[`Класс является родительским для `,c.jsx(n.code,{children:`MetaOg`}),`, `,c.jsx(n.code,{children:`MetaTwitter`}),` и `,c.jsx(n.code,{children:`Meta`}),`.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс может использоваться напрямую через `,c.jsx(n.code,{children:`new MetaManager(listMeta, isProperty)`}),` или служить базовым классом для наследников (`,c.jsx(n.code,{children:`MetaOg`}),`, `,c.jsx(n.code,{children:`MetaTwitter`}),`, `,c.jsx(n.code,{children:`Meta`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listMeta: T`}),` — список имён мета-тегов, которыми будет управлять менеджер.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isProperty?: boolean`}),` — определяет используемый атрибут: `,c.jsx(n.code,{children:`true`}),` для `,c.jsx(n.code,{children:`property`}),` (Open Graph), `,c.jsx(n.code,{children:`false`}),` для `,c.jsx(n.code,{children:`name`}),` (стандартные теги). По умолчанию: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MetaManager } from '@dxtmisha/functional-basic'

// Пример расширения
class MyMeta extends MetaManager<string[]> {
  constructor() {
    super(['description', 'keywords'])
  }
}

const myMeta = new MyMeta()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(name): string`}),` — возвращает содержимое тега по имени. Если не установлен — `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItems(): MetaList<T>`}),` — возвращает объект со всеми тегами: `,c.jsx(n.code,{children:`{ [name]: content }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListMeta(): T`}),` — возвращает список имён управляемых тегов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(name, content): this`}),` — устанавливает тег в DOM (создаёт если нет). Поддерживает цепочку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByList(metaList): this`}),` — устанавливает несколько тегов из объекта. Поддерживает цепочку.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`генерация-html`,children:`Генерация HTML`}),`
`,c.jsx(n.h3,{id:`html-string`,children:c.jsx(n.code,{children:`html(): string`})}),`
`,c.jsxs(n.p,{children:[`Генерирует HTML-строку для всех управляемых тегов с заполненным `,c.jsx(n.code,{children:`content`}),` (экранируя атрибуты через `,c.jsx(n.code,{children:`encodeAttribute`}),`, а для `,c.jsx(n.code,{children:`canonical`}),` формируя `,c.jsx(n.code,{children:`<link rel="canonical" href="...">`}),`). Используется для SSR.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`manager.set('description', 'Моё описание').set('keywords', 'vue, typescript')

manager.html()
// '<meta name="description" content="Моё описание"><meta name="keywords" content="vue, typescript">'
`})}),`
`,c.jsx(n.h3,{id:`protected-tohtmltitletitle-string-string`,children:c.jsx(n.code,{children:`protected toHtmlTitle(title: string): string`})}),`
`,c.jsxs(n.p,{children:[`Защищённый метод для безопасного экранирования спецсимволов HTML (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`&`}),`) в тексте заголовка через `,c.jsx(n.code,{children:`encodeLiteAttribute`}),` с сохранением кавычек.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};