import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ControlAbstract - Клавиатурное управление и навигация фокуса`}),`
`,c.jsx(t.h1,{id:`класс-controlabstract`,children:`Класс ControlAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ControlAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый контроллер`}),`, расширяющий `,c.jsx(t.code,{children:`FrameAbstract`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, предназначенный для реализации WAI-ARIA клавиатурной навигации (`,c.jsx(t.code,{children:`ArrowRight`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`Home`}),`, `,c.jsx(t.code,{children:`End`}),`) с поддержкой RTL и отменяемого асинхронного делегирования фокуса DOM для многоэлементных UI-компонентов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический предикат активности`}),` — предоставляет метод `,c.jsx(t.code,{children:`ControlAbstract.is(props)`}),` для декларативной ленивой инициализации (`,c.jsx(t.code,{children:`canCreate`}),`) в оркестраторах `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` без выделения памяти под неиспользуемые экземпляры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Готовая привязка событий`}),` — геттер `,c.jsx(t.code,{children:`binds`}),` возвращает `,c.jsx(t.code,{children:`{ onKeydown }`}),` при активном управлении или пустой объект `,c.jsx(t.code,{children:`{}`}),` при отключении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита IME-ввода и фокусируемости`}),` — игнорирует события клавиатуры во время композиции (`,c.jsx(t.code,{children:`event.isComposing`}),`) или при `,c.jsx(t.code,{children:`isFocusable() === false`}),`, предотвращая ложные переключения при вводе CJK и вьетнамской раскладки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка RTL`}),` — автоматически инвертирует навигацию по `,c.jsx(t.code,{children:`ArrowLeft`}),` и `,c.jsx(t.code,{children:`ArrowRight`}),` в контексте справа налево (`,c.jsx(t.code,{children:`dir="rtl"`}),` / вычисленный `,c.jsx(t.code,{children:`direction: rtl`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отменяемые кадры фокуса`}),` — наследует `,c.jsx(t.code,{children:`FrameAbstract`}),` (`,c.jsx(t.code,{children:`startFrame`}),` / `,c.jsx(t.code,{children:`stopFrame`}),` / `,c.jsx(t.code,{children:`onUnmounted`}),`) для отмены устаревших `,c.jsx(t.code,{children:`requestAnimationFrame`}),` при частых нажатиях и размонтировании.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная граничная навигация`}),` — защищает `,c.jsx(t.code,{children:`set()`}),`, `,c.jsx(t.code,{children:`next()`}),`, `,c.jsx(t.code,{children:`previous()`}),`, `,c.jsx(t.code,{children:`first()`}),` и `,c.jsx(t.code,{children:`last()`}),` от выхода за границы `,c.jsx(t.code,{children:`[min, max]`}),` и от пустых диапазонов (`,c.jsx(t.code,{children:`min > max`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — проверяет `,c.jsx(t.code,{children:`isDomRuntime()`}),` перед вызовом `,c.jsx(t.code,{children:`requestAnimationFrame`}),` и запросами к DOM при переносе фокуса.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`статические-предикаты`,children:`Статические предикаты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: Readonly<ControlProps>): boolean`}),` — Проверяет, включены ли клавиатурное управление и навигация фокуса (`,c.jsx(t.code,{children:`props?.control !== false`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует базовый контроллер входными свойствами управления и Vue-ссылкой `,c.jsx(t.code,{children:`Ref`}),` на корневой HTML-элемент контейнера.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<ControlProps> | undefined`}),` — Входные свойства компонента с необязательным флагом `,c.jsx(t.code,{children:`control`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Ссылка на корневой HTML-элемент контейнера для поиска целевых элементов фокуса в DOM.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ControlAbstract`}),` — Инициализированное базовое состояние контроллера для наследника.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import type { Ref } from 'vue'
import { ControlAbstract, type ControlProps } from '@dxtmisha/constructor'

export class PaginationControl extends ControlAbstract {
  constructor(
    protected override readonly props: Readonly<ControlProps>,
    protected override readonly element: Ref<HTMLElement | undefined>,
    private readonly getCurrent: () => number,
    private readonly getTotal: () => number,
    private readonly onSelect: (index: number) => void
  ) {
    super(props, element)
  }

  protected override getIndex(): number {
    return this.getCurrent()
  }

  protected override getMin(): number {
    return 1
  }

  protected override getMax(): number {
    return this.getTotal()
  }

  protected override getSelector(index: number): string {
    return \`[data-index="\${index}"]\`
  }

  protected override setIndex(index: number): void {
    this.onSelect(index)
  }
}
`})}),`
`,c.jsx(t.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrBind`}),` — Возвращает `,c.jsx(t.code,{children:`{ onKeydown: this.onKeydown }`}),`, если `,c.jsx(t.code,{children:`isFocusable()`}),` возвращает `,c.jsx(t.code,{children:`true`}),`, иначе `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённое-состояние-и-абстрактный-контракт`,children:`Защищённое состояние и абстрактный контракт`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFocusable(): boolean`}),` — Проверяет доступность клавиатурного управления (по умолчанию `,c.jsx(t.code,{children:`ControlAbstract.is(this.props)`}),`). Может быть переопределён в подклассах для дополнительных условий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRtl(): boolean`}),` — Проверяет, использует ли контейнер или документ направление текста справа налево (`,c.jsx(t.code,{children:`rtl`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getIndex(): number`}),` — Возвращает текущий активный индекс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getMin(): number`}),` — Возвращает минимально доступный индекс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getMax(): number`}),` — Возвращает максимально доступный индекс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getSelector(index: number): string`}),` — Возвращает CSS-селектор DOM-элемента для указанного `,c.jsx(t.code,{children:`index`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract setIndex(index: number): void`}),` — Устанавливает активный индекс во внутреннем состоянии компонента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`методы-навигации-и-фокуса`,children:`Методы навигации и фокуса`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(index: number): void`}),` — Вызывает `,c.jsx(t.code,{children:`setIndex(index)`}),` и переносит DOM-фокус через `,c.jsx(t.code,{children:`focus(index)`}),`, если `,c.jsx(t.code,{children:`index`}),` находится в диапазоне `,c.jsx(t.code,{children:`[getMin(), getMax()]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus(index?: number): void`}),` — Планирует отменяемый кадр анимации через `,c.jsx(t.code,{children:`startFrame`}),` (при `,c.jsx(t.code,{children:`isDomRuntime() === true`}),`), находит элемент по `,c.jsx(t.code,{children:`getSelector(index ?? getIndex())`}),` внутри `,c.jsx(t.code,{children:`element`}),` и вызывает `,c.jsx(t.code,{children:`.focus()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first(): void`}),` — Переходит и переносит фокус на `,c.jsx(t.code,{children:`getMin()`}),` через `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`last(): void`}),` — Переходит и переносит фокус на `,c.jsx(t.code,{children:`getMax()`}),` через `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`next(): void`}),` — Переходит к `,c.jsx(t.code,{children:`getIndex() + 1`}),` и переносит фокус через `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`previous(): void`}),` — Переходит к `,c.jsx(t.code,{children:`getIndex() - 1`}),` и переносит фокус через `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onKeydown(event: KeyboardEvent): void`}),` — Привязанный обработчик клавиш `,c.jsx(t.code,{children:`ArrowRight`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`Home`}),` и `,c.jsx(t.code,{children:`End`}),` (учитывает `,c.jsx(t.code,{children:`isRtl()`}),`, игнорирует `,c.jsx(t.code,{children:`event.isComposing`}),` и `,c.jsx(t.code,{children:`!isFocusable()`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`controlprops`,children:`ControlProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`control?: boolean`}),` — Включает или отключает клавиатурное управление и навигацию фокуса (по умолчанию включено, если не задано `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-и-интеграция-с-ленивой-загрузкой`,children:`Архитектура и интеграция с ленивой загрузкой`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ControlAbstract`}),` спроектирован для совместной работы с системой ленивой инициализации `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(t.code,{children:`canCreate`}),` + `,c.jsx(t.code,{children:`callInstance`}),`):`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивое создание`}),`: зарегистрируйте подкласс в `,c.jsx(t.code,{children:`constructorItems`}),` с условием `,c.jsx(t.code,{children:`canCreate: () => SubClass.is(this.props)`}),`. Если `,c.jsx(t.code,{children:`control`}),` равен `,c.jsx(t.code,{children:`false`}),` (или не выполнено условие подкласса), экземпляр контроллера не создаётся в памяти.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивное отключение`}),`: запрашивайте `,c.jsx(t.code,{children:`binds`}),` через `,c.jsx(t.code,{children:`this.callInstance('focus', item => item.binds, {})`}),`. Если `,c.jsx(t.code,{children:`props.control`}),` изначально `,c.jsx(t.code,{children:`true`}),`, а затем меняется на `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`isFocusable()`}),` динамически вернёт `,c.jsx(t.code,{children:`false`}),`, и `,c.jsx(t.code,{children:`binds`}),` отдаст `,c.jsx(t.code,{children:`{}`}),` для снятия `,c.jsx(t.code,{children:`onKeydown`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { CarouselPaginationFocus } from '@dxtmisha/constructor/CarouselPagination'

export class CustomPagination extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    focus: {
      item: CarouselPaginationFocus,
      canCreate: () => CarouselPaginationFocus.is(this.props),
      parameters: () => [
        this.props,
        this.element,
        () => this.i('selected')
      ]
    }
  }

  get binds(): ConstrBind {
    return this.callInstance('focus', item => item.binds, {})
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};