import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/DesignLifecycleDelayAbstract`}),`
`,c.jsx(n.h1,{id:`класс-designlifecycledelayabstract`,children:`Класс DesignLifecycleDelayAbstract`}),`
`,c.jsxs(n.p,{children:[`Абстрактный базовый класс зависимостей жизненного цикла, расширяющий `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` управлением именованными таймерами `,c.jsx(n.code,{children:`setTimeout`}),`. Лениво хранит активные дескрипторы таймеров в `,c.jsx(n.code,{children:`Map`}),` по ключу (по умолчанию `,c.jsx(n.code,{children:`'default'`}),` для одиночного таймера), автоматически отменяет предыдущие таймеры с тем же ключом, удаляет дескриптор перед вызовом колбэка и очищает все ожидающие таймеры при размонтировании через `,c.jsx(n.code,{children:`stopAll()`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Наследует `,c.jsx(n.code,{children:`DesignLifecycleAbstract`})]}),` — сохраняет обработчики жизненного цикла (`,c.jsx(n.code,{children:`onMounted`}),`, `,c.jsx(n.code,{children:`onUnmounted`}),`), `,c.jsx(n.code,{children:`setScope()`}),`, наблюдатели, кадры анимации и ленивые хелперы событий.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Ленивое хранение в `,c.jsx(n.code,{children:`Map`})]}),` — поле `,c.jsx(n.code,{children:`timeoutStops`}),` остаётся `,c.jsx(n.code,{children:`undefined`}),` до запуска таймера и сбрасывается в `,c.jsx(n.code,{children:`undefined`}),` после опустошения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка одиночного и именованных таймеров`}),` — использует ключ `,c.jsx(n.code,{children:`'default'`}),` по умолчанию или управляет несколькими независимыми таймерами по строковому идентификатору.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от наложения`}),` — повторный вызов `,c.jsx(n.code,{children:`startTimeout()`}),` с тем же ключом автоматически отменяет предыдущий таймер с этим ключом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоочистка при размонтировании`}),` — переопределяет `,c.jsx(n.code,{children:`stopAll()`}),` для очистки всех активных таймеров вместе с наблюдателями, кадрами анимации и событиями.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Наследуйте абстрактный класс; не создавайте его напрямую.`}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Подклассы запускают отложенные колбэки через `,c.jsx(n.code,{children:`startTimeout(callback, delay, name)`}),` и проверяют активность через `,c.jsx(n.code,{children:`hasTimeout(name)`}),`. Если `,c.jsx(n.code,{children:`name`}),` не передан, используется `,c.jsx(n.code,{children:`'default'`}),`. Вызов `,c.jsx(n.code,{children:`startTimeout()`}),` предварительно отменяет существующий таймер с тем же `,c.jsx(n.code,{children:`name`}),` перед планированием нового `,c.jsx(n.code,{children:`setTimeout`}),`. Непосредственно перед вызовом `,c.jsx(n.code,{children:`callback`}),` дескриптор удаляется из `,c.jsx(n.code,{children:`timeoutStops`}),`, поэтому рекурсивный или повторный вызов `,c.jsx(n.code,{children:`startTimeout()`}),` внутри колбэка работает корректно. Метод `,c.jsx(n.code,{children:`stopTimeout(...names)`}),` отменяет и удаляет указанные таймеры (или `,c.jsx(n.code,{children:`'default'`}),`, если аргументы не переданы), а `,c.jsx(n.code,{children:`stopTimeoutAll()`}),` очищает все активные таймеры. Поскольку `,c.jsx(n.code,{children:`DesignLifecycleDelayAbstract`}),` переопределяет `,c.jsx(n.code,{children:`stopAll()`}),`, `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` автоматически очищает все ожидающие таймеры при размонтировании.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

class DelayDependency extends DesignLifecycleDelayAbstract {
  startShow(callback: () => void): void {
    this.startTimeout(callback, 240, 'show')
  }

  startDefault(callback: () => void): void {
    this.startTimeout(callback, 500)
  }

  isDefaultActive(): boolean {
    return this.hasTimeout()
  }
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopAll(): this`}),` — Останавливает и очищает все зарегистрированные наблюдатели, кадры анимации, экземпляры событий и ожидающие таймеры задержки (автоматически вызывается из `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` при размонтировании).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopTimeout(...names: string[]): this`}),` — Останавливает и удаляет активные таймеры по одному или нескольким идентификаторам; если идентификаторы не переданы, останавливает таймер `,c.jsx(n.code,{children:`'default'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopTimeoutAll(): this`}),` — Немедленно останавливает и очищает все активные таймеры задержки.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasTimeout(name?: string): boolean`}),` — Проверяет, активен ли в данный момент таймер с указанным идентификатором (по умолчанию `,c.jsx(n.code,{children:`'default'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeTimeout(name: string, timeoutId: ReturnType<typeof setTimeout>): void`}),` — Удаляет отслеживаемый дескриптор таймера из карты, если он совпадает с текущим, и сбрасывает карту в `,c.jsx(n.code,{children:`undefined`}),` при опустошении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`startTimeout(callback: () => void, delay?: number, name?: string): this`}),` — Планирует вызов `,c.jsx(n.code,{children:`setTimeout`}),` под ключом `,c.jsx(n.code,{children:`name`}),` (по умолчанию `,c.jsx(n.code,{children:`'default'`}),`) с задержкой `,c.jsx(n.code,{children:`delay`}),` (по умолчанию `,c.jsx(n.code,{children:`0`}),`), отменяя предыдущий таймер с тем же ключом и удаляя дескриптор перед вызовом `,c.jsx(n.code,{children:`callback`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};