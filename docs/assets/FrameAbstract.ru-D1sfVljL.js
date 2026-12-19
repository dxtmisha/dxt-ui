import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FrameAbstract - Управление кадрами анимации и жизненным циклом`}),`
`,c.jsx(n.h1,{id:`класс-frameabstract`,children:`Класс FrameAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FrameAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, предназначенный для планирования, коалесцирования и отмены вызовов `,c.jsx(n.code,{children:`requestAnimationFrame`}),` с автоматической очисткой при размонтировании компонента.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Коалесцирование кадров`}),` — автоматически отменяет предыдущий ожидающий кадр при каждом вызове `,c.jsx(n.code,{children:`startFrame()`}),`, гарантируя выполнение только последнего колбэка при частых событиях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая очистка при размонтировании`}),` — реализует `,c.jsx(n.code,{children:`onUnmounted`}),` из `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` в виде привязанного стрелочного свойства для отмены ожидающего кадра при размонтировании.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность при рекурсивном вызове`}),` — сбрасывает `,c.jsx(n.code,{children:`frameId`}),` непосредственно перед вызовом колбэка, позволяя планировать следующий кадр изнутри самого колбэка без затирания нового `,c.jsx(n.code,{children:`frameId`}),` и лишней отмены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Корректная обработка нулевого ID`}),` — использует строгую проверку `,c.jsx(n.code,{children:`frameId !== undefined`}),`, исключая ошибки при возврате `,c.jsx(n.code,{children:`0`}),` из `,c.jsx(n.code,{children:`requestAnimationFrame`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — проверяет `,c.jsx(n.code,{children:`isDomRuntime()`}),` перед вызовом `,c.jsx(n.code,{children:`requestAnimationFrame`}),` и `,c.jsx(n.code,{children:`cancelAnimationFrame`}),`, исключая обращения к браузерным API при серверном рендеринге.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`жизненный-цикл`,children:`Жизненный цикл`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`override readonly onUnmounted: () => void`}),` — Привязанный обработчик жизненного цикла после размонтирования компонента, отменяющий ожидающий кадр через `,c.jsx(n.code,{children:`this.stopFrame()`}),`. Подклассы, переопределяющие `,c.jsx(n.code,{children:`onUnmounted`}),`, должны вызывать `,c.jsx(n.code,{children:`this.stopFrame()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`планирование-кадров`,children:`Планирование кадров`}),`
`,c.jsx(n.h4,{id:`startframe`,children:c.jsx(n.code,{children:`startFrame`})}),`
`,c.jsxs(n.p,{children:[`Планирует вызов кадра анимации, предварительно отменяя предыдущий ожидающий кадр. Безопасно пропускает выполнение при SSR, если `,c.jsx(n.code,{children:`isDomRuntime()`}),` возвращает `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: FrameRequestCallback`}),` — Функция, вызываемая на следующем кадре анимации и получающая временную метку `,c.jsx(n.code,{children:`DOMHighResTimeStamp`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class ScrollTracker extends FrameAbstract {
  scheduleMeasure(onMeasure: (timestamp: number) => void): void {
    this.startFrame((time) => {
      onMeasure(time)
    })
  }
}
`})}),`
`,c.jsx(n.h4,{id:`stopframe`,children:c.jsx(n.code,{children:`stopFrame`})}),`
`,c.jsxs(n.p,{children:[`Отменяет текущий ожидающий вызов кадра анимации через `,c.jsx(n.code,{children:`cancelAnimationFrame`}),` (при `,c.jsx(n.code,{children:`isDomRuntime() === true`}),`) и сбрасывает `,c.jsx(n.code,{children:`frameId`}),` в `,c.jsx(n.code,{children:`undefined`}),`. Безопасен для повторных вызовов при отсутствии активного кадра.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Отсутствуют`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class FieldMeasurement extends FrameAbstract {
  override readonly onUnmounted = (): void => {
    this.stopFrame()
  }
}
`})}),`
`,c.jsx(n.h2,{id:`архитектура-и-наследование`,children:`Архитектура и наследование`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FrameAbstract`}),` предоставляет защищённое поле `,c.jsx(n.code,{children:`frameId?: number`}),` и напрямую интегрируется с оркестрацией жизненного цикла `,c.jsx(n.code,{children:`DesignLogicAbstract`}),`:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое освобождение`}),`: подклассы, не переопределяющие `,c.jsx(n.code,{children:`onUnmounted`}),` (например, `,c.jsx(n.code,{children:`ControlAbstract`}),`), автоматически наследуют `,c.jsx(n.code,{children:`FrameAbstract.onUnmounted`}),` для отмены кадров при размонтировании.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Дополнительная очистка в подклассах`}),`: подклассы, переопределяющие `,c.jsx(n.code,{children:`onUnmounted`}),` для снятия слушателей или наблюдателей (например, `,c.jsx(n.code,{children:`FieldSize`}),`), обязаны вызывать `,c.jsx(n.code,{children:`this.stopFrame()`}),` внутри своего обработчика `,c.jsx(n.code,{children:`onUnmounted`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивные циклы кадров`}),`: поскольку `,c.jsx(n.code,{children:`frameId`}),` сбрасывается до вызова `,c.jsx(n.code,{children:`callback(time)`}),`, подклассы могут безопасно вызывать `,c.jsx(n.code,{children:`this.startFrame(...)`}),` внутри колбэка для поэтапного выравнивания раскладки.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};