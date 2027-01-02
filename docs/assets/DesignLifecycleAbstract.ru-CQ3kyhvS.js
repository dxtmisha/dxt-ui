import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/DesignLifecycleAbstract`}),`
`,c.jsx(t.h1,{id:`класс-designlifecycleabstract`,children:`Класс DesignLifecycleAbstract`}),`
`,c.jsxs(t.p,{children:[`Абстрактный базовый класс зависимостей с синхронными обработчиками жизненного цикла. `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` вызывает эти обработчики только у экземпляров, наследующих этот класс. Также предоставляет привязку области эффектов Vue (`,c.jsx(t.code,{children:`public setScope`}),`), ленивое управление наблюдателями (`,c.jsx(t.code,{children:`protected registerWatch`}),`, `,c.jsx(t.code,{children:`public stopWatch`}),`), SSR-безопасное управление кадрами анимации (`,c.jsx(t.code,{children:`protected registerAnimationFrame`}),`, `,c.jsx(t.code,{children:`protected startAnimationFrame`}),`, `,c.jsx(t.code,{children:`public stopAnimationFrame`}),`), ленивое управление слушателями событий (`,c.jsx(t.code,{children:`protected hasEventItem`}),`, `,c.jsx(t.code,{children:`protected getEventItem`}),`, `,c.jsx(t.code,{children:`protected registerEventItem`}),`, `,c.jsx(t.code,{children:`protected startEventItem`}),`, `,c.jsx(t.code,{children:`protected resetEventItem`}),`, `,c.jsx(t.code,{children:`protected removeEventItem`}),`, `,c.jsx(t.code,{children:`public stopEventAll`}),`, `,c.jsx(t.code,{children:`public stopEventItem`}),`) и единый сброс всех ресурсов (`,c.jsx(t.code,{children:`public stopAll`}),`) без аллокации структур, пока ресурсы не зарегистрированы.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Необязательные обработчики`}),` — любой из обработчиков (`,c.jsx(t.code,{children:`onMounted`}),` или `,c.jsx(t.code,{children:`onUnmounted`}),`) можно не реализовывать.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Привязанная область эффектов`}),` — прикрепляйте `,c.jsx(t.code,{children:`EffectScope`}),` Vue через `,c.jsx(t.code,{children:`setScope()`}),` (выполняется автоматически из `,c.jsx(t.code,{children:`DesignLogicAbstract`}),`), чтобы ленивые фабрики событий запускались внутри этой области даже из асинхронных колбэков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Встроенные хелперы наблюдателей`}),` — регистрируйте `,c.jsx(t.code,{children:`WatchStopHandle`}),` через `,c.jsx(t.code,{children:`registerWatch()`}),` и останавливайте их через `,c.jsx(t.code,{children:`stopWatch()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Встроенные хелперы кадров анимации`}),` — планируйте кадры с автоотменой предыдущих через `,c.jsx(t.code,{children:`startAnimationFrame()`}),`, регистрируйте ID вручную через `,c.jsx(t.code,{children:`registerAnimationFrame()`}),` и отменяйте через `,c.jsx(t.code,{children:`stopAnimationFrame()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Встроенные ленивые хелперы событий`}),` — регистрируйте фабрики `,c.jsx(t.code,{children:`EventItem`}),` / `,c.jsx(t.code,{children:`EventRef`}),` по идентификатору через `,c.jsx(t.code,{children:`registerEventItem()`}),`, получайте и кэшируйте экземпляры по требованию через `,c.jsx(t.code,{children:`getEventItem()`}),`, управляйте ими через `,c.jsx(t.code,{children:`startEventItem()`}),` / `,c.jsx(t.code,{children:`stopEventItem()`}),` (при вызове без имён действуют на все записи), сбрасывайте кэшированные `,c.jsx(t.code,{children:`item`}),` через `,c.jsx(t.code,{children:`resetEventItem()`}),`, удаляйте записи через `,c.jsx(t.code,{children:`removeEventItem()`}),` и очищайте все через `,c.jsx(t.code,{children:`stopEventAll()`}),` (автоматически вызывается при размонтировании).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронный контракт`}),` — обработчики жизненного цикла возвращают `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Явный вызов`}),` — создание зависимости не запускает обработчики.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Наследуйте абстрактный класс; не создавайте его напрямую.`}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Подклассы реализуют необязательные readonly-свойства `,c.jsx(t.code,{children:`onMounted?: (scope?: EffectScope) => void`}),` и `,c.jsx(t.code,{children:`onUnmounted?: (scope?: EffectScope) => void`}),`, получающие активную область эффектов Vue `,c.jsx(t.code,{children:`EffectScope`}),`. `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` автоматически передаёт сохранённую область через `,c.jsx(t.code,{children:`setScope()`}),` при инициализации зависимости. Подклассы, работающие с наблюдателями, кадрами анимации или событиями, регистрируют их через `,c.jsx(t.code,{children:`registerWatch(...)`}),`, `,c.jsx(t.code,{children:`registerAnimationFrame(...)`}),`, `,c.jsx(t.code,{children:`startAnimationFrame(...)`}),` или `,c.jsx(t.code,{children:`registerEventItem(...)`}),`. Фабрики событий, переданные в `,c.jsx(t.code,{children:`registerEventItem()`}),`, сохраняются без немедленного вызова до первого обращения к `,c.jsx(t.code,{children:`getEventItem()`}),` или `,c.jsx(t.code,{children:`startEventItem()`}),` (либо при `,c.jsx(t.code,{children:`isStart = true`}),`), а повторная регистрация уже существующего ключа пропускается без перезаписи. Если область задана через `,c.jsx(t.code,{children:`setScope()`}),`, `,c.jsx(t.code,{children:`getEventItem()`}),` вызывает фабрику внутри `,c.jsx(t.code,{children:`scope.run(...)`}),`, пока область активна, и пропускает создание (возвращая `,c.jsx(t.code,{children:`undefined`}),`), если область остановлена. Вызов `,c.jsx(t.code,{children:`startEventItem()`}),`, `,c.jsx(t.code,{children:`stopEventItem()`}),`, `,c.jsx(t.code,{children:`resetEventItem()`}),` или `,c.jsx(t.code,{children:`removeEventItem()`}),` без аргументов применяется ко всем зарегистрированным записям событий. `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` автоматически вызывает `,c.jsx(t.code,{children:`stopAll()`}),` (`,c.jsx(t.code,{children:`stopWatch()`}),`, `,c.jsx(t.code,{children:`stopAnimationFrame()`}),` и `,c.jsx(t.code,{children:`stopEventAll()`}),`) у каждого экземпляра `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` при размонтировании (до вызова `,c.jsx(t.code,{children:`onUnmounted`}),`, даже если `,c.jsx(t.code,{children:`onUnmounted`}),` не реализован).`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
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
`,c.jsx(t.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onMounted: ((scope?: EffectScope) => void) | undefined`}),` — Необязательный синхронный обработчик монтирования, получающий активную область эффектов Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted: ((scope?: EffectScope) => void) | undefined`}),` — Необязательный синхронный обработчик очистки, получающий область эффектов Vue.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setScope(scope?: EffectScope): this`}),` — Устанавливает область эффектов Vue `,c.jsx(t.code,{children:`EffectScope`}),`, связанную с экземпляром, чтобы ленивые фабрики событий выполнялись внутри неё.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopAll(): this`}),` — Немедленно останавливает и очищает все зарегистрированные наблюдатели, кадры анимации и экземпляры событий (автоматически вызывается из `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` при размонтировании).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopAnimationFrame(): this`}),` — Немедленно отменяет и очищает все зарегистрированные кадры анимации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopEventAll(): this`}),` — Немедленно останавливает все созданные экземпляры событий и очищает карту зарегистрированных записей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopEventItem(...names: string[]): this`}),` — Останавливает уже созданные экземпляры событий по одному или нескольким идентификаторам без удаления из карты; если идентификаторы не переданы, останавливает все созданные события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWatch(): this`}),` — Немедленно останавливает и очищает все зарегистрированные наблюдатели.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasEventItem(name: string): boolean`}),` — Проверяет, зарегистрирована ли запись события с указанным идентификатором.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>(name: string): EventItem<E, O, D> | undefined`}),` — Возвращает экземпляр события для `,c.jsx(t.code,{children:`name`}),`, при первом обращении лениво вызывая фабрику и кэшируя результат (внутри активной привязанной `,c.jsx(t.code,{children:`EffectScope`}),`, если она задана; пропускает создание и возвращает `,c.jsx(t.code,{children:`undefined`}),`, если привязанная область неактивна или ключ не зарегистрирован).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeAnimationFrame(frame?: number): void`}),` — Удаляет завершённый идентификатор кадра анимации из списка отслеживания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeEventItem(...names: string[]): this`}),` — Останавливает (если был создан) и удаляет зарегистрированные записи событий из карты по одному или нескольким идентификаторам; если идентификаторы не переданы, удаляет все записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetEventItem(...names: string[]): this`}),` — Останавливает и очищает кэшированные экземпляры событий (`,c.jsx(t.code,{children:`item`}),`), сохраняя зарегистрированные фабрики для последующего ленивого пересоздания; если идентификаторы не переданы, сбрасывает все записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerAnimationFrame(...frames: (number | undefined)[]): this`}),` — Регистрирует один или несколько числовых идентификаторов кадров анимации для управляемой отмены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>(name: string, callback: () => EventItem<E, O, D>, isStart?: boolean): this`}),` — Регистрирует ленивую фабрику `,c.jsx(t.code,{children:`EventItem`}),` (или `,c.jsx(t.code,{children:`EventRef`}),`) под идентификатором `,c.jsx(t.code,{children:`name`}),`, если записи с таким ключом ещё нет, сразу создаёт и запускает событие при `,c.jsx(t.code,{children:`isStart = true`}),` и возвращает `,c.jsx(t.code,{children:`this`}),` для чейнинга.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerWatch(...stops: (WatchStopHandle | undefined)[]): this`}),` — Регистрирует одну или несколько функций остановки наблюдателей для управляемой очистки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`startAnimationFrame(callback: FrameRequestCallback, isSsr?: boolean): this`}),` — Отменяет ранее зарегистрированные ожидающие кадры и планирует новый SSR-безопасный вызов `,c.jsx(t.code,{children:`requestAnimationFrame`}),`; если `,c.jsx(t.code,{children:`isSsr`}),` равен `,c.jsx(t.code,{children:`true`}),`, вызывает `,c.jsx(t.code,{children:`callback(0)`}),` сразу в SSR-среде.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`startEventItem(...names: string[]): this`}),` — Запускает зарегистрированные экземпляры событий по одному или нескольким идентификаторам, лениво создавая их при необходимости; если идентификаторы не переданы, запускает все зарегистрированные записи.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`designlifecycleeventitem`,children:`DesignLifecycleEventItem`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`DesignLifecycleEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => EventItem<E, O, D>`}),` — Фабричная функция, создающая экземпляр события.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: EventItem<E, O, D>`}),` — Лениво созданный и кэшированный экземпляр события.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};