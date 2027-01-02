import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/UrlInstanceAbstract - Базовый класс состояния в URL`}),`
`,c.jsx(t.h1,{id:`класс-urlinstanceabstract`,children:`Класс UrlInstanceAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`UrlInstanceAbstract`}),` — `,c.jsx(t.strong,{children:`базовый класс состояния, хранимого в URL`}),`, общий для реализаций hash и query. Он хранит разобранные данные, уведомляет наблюдателей об изменившихся ключах и записывает обновления обратно в адрес.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`данные`,children:`Данные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — читает значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — изменяет значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — подписывается на изменения ключа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — отменяет подписку.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`жизненный-цикл`,children:`Жизненный цикл`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reload(): this`}),` — при первом вызове инициализирует, далее обновляет данные из URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — очищает таймеры и обработчики.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`точки-расширения`,children:`Точки расширения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract getLocation(): Record<string, unknown>`}),` — разбирает данные из URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract update(): this`}),` — записывает данные в URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract init(): this`}),` — инициализирует данные и обработчики.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract removeListener(): void`}),` — удаляет обработчики window.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.p,{children:`Наследуйте класс, чтобы хранить состояние в другой части адреса.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { UrlInstanceAbstract } from '@dxtmisha/functional-basic'

class MemoryUrl extends UrlInstanceAbstract {
  protected source: Record<string, unknown> = {}

  protected getLocation(): Record<string, unknown> {
    return { ...this.source }
  }

  protected removeListener(): void {}

  protected update(): this {
    this.source = { ...this.getData() }
    return this
  }

  protected init(): this {
    return this.initData()
  }
}

const url = new MemoryUrl().reload()

url.set('page', 2)
url.get('page', 1) // 2
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};