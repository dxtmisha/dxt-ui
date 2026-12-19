import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/DesignLifecycleAbstract`}),`
`,c.jsx(n.h1,{id:`класс-designlifecycleabstract`,children:`Класс DesignLifecycleAbstract`}),`
`,c.jsxs(n.p,{children:[`Абстрактный базовый класс зависимостей с синхронными обработчиками жизненного цикла. `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` вызывает эти обработчики только у экземпляров, наследующих этот класс. Также предоставляет привязку области эффектов Vue (`,c.jsx(n.code,{children:`public setScope`}),`), ленивое управление наблюдателями (`,c.jsx(n.code,{children:`protected registerWatch`}),`, `,c.jsx(n.code,{children:`public stopWatch`}),`), SSR-безопасное управление кадрами анимации (`,c.jsx(n.code,{children:`protected registerAnimationFrame`}),`, `,c.jsx(n.code,{children:`protected startAnimationFrame`}),`, `,c.jsx(n.code,{children:`public stopAnimationFrame`}),`), ленивое управление слушателями событий (`,c.jsx(n.code,{children:`protected hasEventItem`}),`, `,c.jsx(n.code,{children:`protected getEventItem`}),`, `,c.jsx(n.code,{children:`protected registerEventItem`}),`, `,c.jsx(n.code,{children:`protected startEventItem`}),`, `,c.jsx(n.code,{children:`protected resetEventItem`}),`, `,c.jsx(n.code,{children:`protected removeEventItem`}),`, `,c.jsx(n.code,{children:`public stopEventAll`}),`, `,c.jsx(n.code,{children:`public stopEventItem`}),`) и единый сброс всех ресурсов (`,c.jsx(n.code,{children:`public stopAll`}),`) без аллокации структур, пока ресурсы не зарегистрированы.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Необязательные обработчики`}),` — любой из обработчиков (`,c.jsx(n.code,{children:`onMounted`}),` или `,c.jsx(n.code,{children:`onUnmounted`}),`) можно не реализовывать.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Привязанная область эффектов`}),` — прикрепляйте `,c.jsx(n.code,{children:`EffectScope`}),` Vue через `,c.jsx(n.code,{children:`setScope()`}),` (выполняется автоматически из `,c.jsx(n.code,{children:`DesignLogicAbstract`}),`), чтобы ленивые фабрики событий запускались внутри этой области даже из асинхронных колбэков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Встроенные хелперы наблюдателей`}),` — регистрируйте `,c.jsx(n.code,{children:`WatchStopHandle`}),` через `,c.jsx(n.code,{children:`registerWatch()`}),` и останавливайте их через `,c.jsx(n.code,{children:`stopWatch()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Встроенные хелперы кадров анимации`}),` — планируйте кадры с автоотменой предыдущих через `,c.jsx(n.code,{children:`startAnimationFrame()`}),`, регистрируйте ID вручную через `,c.jsx(n.code,{children:`registerAnimationFrame()`}),` и отменяйте через `,c.jsx(n.code,{children:`stopAnimationFrame()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Встроенные ленивые хелперы событий`}),` — регистрируйте фабрики `,c.jsx(n.code,{children:`EventItem`}),` / `,c.jsx(n.code,{children:`EventRef`}),` по идентификатору через `,c.jsx(n.code,{children:`registerEventItem()`}),`, получайте и кэшируйте экземпляры по требованию через `,c.jsx(n.code,{children:`getEventItem()`}),`, управляйте ими через `,c.jsx(n.code,{children:`startEventItem()`}),` / `,c.jsx(n.code,{children:`stopEventItem()`}),` (при вызове без имён действуют на все записи), сбрасывайте кэшированные `,c.jsx(n.code,{children:`item`}),` через `,c.jsx(n.code,{children:`resetEventItem()`}),`, удаляйте записи через `,c.jsx(n.code,{children:`removeEventItem()`}),` и очищайте все через `,c.jsx(n.code,{children:`stopEventAll()`}),` (автоматически вызывается при размонтировании).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронный контракт`}),` — обработчики жизненного цикла возвращают `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Явный вызов`}),` — создание зависимости не запускает обработчики.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Наследуйте абстрактный класс; не создавайте его напрямую.`}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Подклассы реализуют необязательные readonly-свойства `,c.jsx(n.code,{children:`onMounted?: (scope?: EffectScope) => void`}),` и `,c.jsx(n.code,{children:`onUnmounted?: (scope?: EffectScope) => void`}),`, получающие активную область эффектов Vue `,c.jsx(n.code,{children:`EffectScope`}),`. `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` автоматически передаёт сохранённую область через `,c.jsx(n.code,{children:`setScope()`}),` при инициализации зависимости. Подклассы, работающие с наблюдателями, кадрами анимации или событиями, регистрируют их через `,c.jsx(n.code,{children:`registerWatch(...)`}),`, `,c.jsx(n.code,{children:`registerAnimationFrame(...)`}),`, `,c.jsx(n.code,{children:`startAnimationFrame(...)`}),` или `,c.jsx(n.code,{children:`registerEventItem(...)`}),`. Фабрики событий, переданные в `,c.jsx(n.code,{children:`registerEventItem()`}),`, сохраняются без немедленного вызова до первого обращения к `,c.jsx(n.code,{children:`getEventItem()`}),` или `,c.jsx(n.code,{children:`startEventItem()`}),` (либо при `,c.jsx(n.code,{children:`isStart = true`}),`), а повторная регистрация уже существующего ключа пропускается без перезаписи. Если область задана через `,c.jsx(n.code,{children:`setScope()`}),`, `,c.jsx(n.code,{children:`getEventItem()`}),` вызывает фабрику внутри `,c.jsx(n.code,{children:`scope.run(...)`}),`, пока область активна, и пропускает создание (возвращая `,c.jsx(n.code,{children:`undefined`}),`), если область остановлена. Вызов `,c.jsx(n.code,{children:`startEventItem()`}),`, `,c.jsx(n.code,{children:`stopEventItem()`}),`, `,c.jsx(n.code,{children:`resetEventItem()`}),` или `,c.jsx(n.code,{children:`removeEventItem()`}),` без аргументов применяется ко всем зарегистрированным записям событий. `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` автоматически вызывает `,c.jsx(n.code,{children:`stopAll()`}),` (`,c.jsx(n.code,{children:`stopWatch()`}),`, `,c.jsx(n.code,{children:`stopAnimationFrame()`}),` и `,c.jsx(n.code,{children:`stopEventAll()`}),`) у каждого экземпляра `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` при размонтировании (до вызова `,c.jsx(n.code,{children:`onUnmounted`}),`, даже если `,c.jsx(n.code,{children:`onUnmounted`}),` не реализован).`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
import { DesignLifecycleAbstract, EventRef } from '@dxtmisha/functional'

class Dependency extends DesignLifecycleAbstract {
  readonly element = ref<HTMLElement>()

  override readonly onMounted = (): void => {
    this.stopWatch()
    this
      .registerEventItem('resize', () => new EventRef(this.element, undefined, 'resize', () => {
        this.startAnimationFrame(() => {})
      }))
      .startEventItem()
    this.registerWatch(watch(this.element, () => this.startEventItem()))
  }
}
`})}),`
`,c.jsx(n.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onMounted: ((scope?: EffectScope) => void) | undefined`}),` — Необязательный синхронный обработчик монтирования, получающий активную область эффектов Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onUnmounted: ((scope?: EffectScope) => void) | undefined`}),` — Необязательный синхронный обработчик очистки, получающий область эффектов Vue.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setScope(scope?: EffectScope): this`}),` — Устанавливает область эффектов Vue `,c.jsx(n.code,{children:`EffectScope`}),`, связанную с экземпляром, чтобы ленивые фабрики событий выполнялись внутри неё.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopAll(): this`}),` — Немедленно останавливает и очищает все зарегистрированные наблюдатели, кадры анимации и экземпляры событий (автоматически вызывается из `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` при размонтировании).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopAnimationFrame(): this`}),` — Немедленно отменяет и очищает все зарегистрированные кадры анимации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopEventAll(): this`}),` — Немедленно останавливает все созданные экземпляры событий и очищает карту зарегистрированных записей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopEventItem(...names: string[]): this`}),` — Останавливает уже созданные экземпляры событий по одному или нескольким идентификаторам без удаления из карты; если идентификаторы не переданы, останавливает все созданные события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWatch(): this`}),` — Немедленно останавливает и очищает все зарегистрированные наблюдатели.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasEventItem(name: string): boolean`}),` — Проверяет, зарегистрирована ли запись события с указанным идентификатором.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>(name: string): EventItem<E, O, D> | undefined`}),` — Возвращает экземпляр события для `,c.jsx(n.code,{children:`name`}),`, при первом обращении лениво вызывая фабрику и кэшируя результат (внутри активной привязанной `,c.jsx(n.code,{children:`EffectScope`}),`, если она задана; пропускает создание и возвращает `,c.jsx(n.code,{children:`undefined`}),`, если привязанная область неактивна или ключ не зарегистрирован).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeAnimationFrame(frame?: number): void`}),` — Удаляет завершённый идентификатор кадра анимации из списка отслеживания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeEventItem(...names: string[]): this`}),` — Останавливает (если был создан) и удаляет зарегистрированные записи событий из карты по одному или нескольким идентификаторам; если идентификаторы не переданы, удаляет все записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetEventItem(...names: string[]): this`}),` — Останавливает и очищает кэшированные экземпляры событий (`,c.jsx(n.code,{children:`item`}),`), сохраняя зарегистрированные фабрики для последующего ленивого пересоздания; если идентификаторы не переданы, сбрасывает все записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerAnimationFrame(...frames: (number | undefined)[]): this`}),` — Регистрирует один или несколько числовых идентификаторов кадров анимации для управляемой отмены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>(name: string, callback: () => EventItem<E, O, D>, isStart?: boolean): this`}),` — Регистрирует ленивую фабрику `,c.jsx(n.code,{children:`EventItem`}),` (или `,c.jsx(n.code,{children:`EventRef`}),`) под идентификатором `,c.jsx(n.code,{children:`name`}),`, если записи с таким ключом ещё нет, сразу создаёт и запускает событие при `,c.jsx(n.code,{children:`isStart = true`}),` и возвращает `,c.jsx(n.code,{children:`this`}),` для чейнинга.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerWatch(...stops: (WatchStopHandle | undefined)[]): this`}),` — Регистрирует одну или несколько функций остановки наблюдателей для управляемой очистки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`startAnimationFrame(callback: FrameRequestCallback, isSsr?: boolean): this`}),` — Отменяет ранее зарегистрированные ожидающие кадры и планирует новый SSR-безопасный вызов `,c.jsx(n.code,{children:`requestAnimationFrame`}),`; если `,c.jsx(n.code,{children:`isSsr`}),` равен `,c.jsx(n.code,{children:`true`}),`, вызывает `,c.jsx(n.code,{children:`callback(0)`}),` сразу в SSR-среде.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`startEventItem(...names: string[]): this`}),` — Запускает зарегистрированные экземпляры событий по одному или нескольким идентификаторам, лениво создавая их при необходимости; если идентификаторы не переданы, запускает все зарегистрированные записи.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`designlifecycleeventitem`,children:`DesignLifecycleEventItem`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`DesignLifecycleEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => EventItem<E, O, D>`}),` — Фабричная функция, создающая экземпляр события.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: EventItem<E, O, D>`}),` — Лениво созданный и кэшированный экземпляр события.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};