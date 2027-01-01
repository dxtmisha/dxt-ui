import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/UrlInstanceAbstract - Базовый класс состояния в URL`}),`
`,c.jsx(n.h1,{id:`класс-urlinstanceabstract`,children:`Класс UrlInstanceAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`UrlInstanceAbstract`}),` — `,c.jsx(n.strong,{children:`базовый класс состояния, хранимого в URL`}),`, общий для реализаций hash и query. Он хранит разобранные данные, уведомляет наблюдателей об изменившихся ключах и записывает обновления обратно в адрес.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`данные`,children:`Данные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — читает значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — изменяет значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — подписывается на изменения ключа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — отменяет подписку.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`жизненный-цикл`,children:`Жизненный цикл`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reload(): this`}),` — при первом вызове инициализирует, далее обновляет данные из URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — очищает таймеры и обработчики.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`точки-расширения`,children:`Точки расширения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract getLocation(): Record<string, unknown>`}),` — разбирает данные из URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract update(): this`}),` — записывает данные в URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract init(): this`}),` — инициализирует данные и обработчики.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract removeListener(): void`}),` — удаляет обработчики window.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.p,{children:`Наследуйте класс, чтобы хранить состояние в другой части адреса.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { UrlInstanceAbstract } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};