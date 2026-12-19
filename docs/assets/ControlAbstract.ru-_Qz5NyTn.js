import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/ControlAbstract - Клавиатурное управление и навигация фокуса`}),`
`,c.jsx(n.h1,{id:`класс-controlabstract`,children:`Класс ControlAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ControlAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый контроллер`}),`, расширяющий `,c.jsx(n.code,{children:`FrameAbstract`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, предназначенный для реализации WAI-ARIA клавиатурной навигации (`,c.jsx(n.code,{children:`ArrowRight`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`Home`}),`, `,c.jsx(n.code,{children:`End`}),`) с поддержкой RTL и отменяемого асинхронного делегирования фокуса DOM для многоэлементных UI-компонентов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический предикат активности`}),` — предоставляет метод `,c.jsx(n.code,{children:`ControlAbstract.is(props)`}),` для декларативной ленивой инициализации (`,c.jsx(n.code,{children:`canCreate`}),`) в оркестраторах `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` без выделения памяти под неиспользуемые экземпляры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Готовая привязка событий`}),` — геттер `,c.jsx(n.code,{children:`binds`}),` возвращает `,c.jsx(n.code,{children:`{ onKeydown }`}),` при активном управлении или пустой объект `,c.jsx(n.code,{children:`{}`}),` при отключении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита IME-ввода и фокусируемости`}),` — игнорирует события клавиатуры во время композиции (`,c.jsx(n.code,{children:`event.isComposing`}),`) или при `,c.jsx(n.code,{children:`isFocusable() === false`}),`, предотвращая ложные переключения при вводе CJK и вьетнамской раскладки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка RTL`}),` — автоматически инвертирует навигацию по `,c.jsx(n.code,{children:`ArrowLeft`}),` и `,c.jsx(n.code,{children:`ArrowRight`}),` в контексте справа налево (`,c.jsx(n.code,{children:`dir="rtl"`}),` / вычисленный `,c.jsx(n.code,{children:`direction: rtl`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отменяемые кадры фокуса`}),` — наследует `,c.jsx(n.code,{children:`FrameAbstract`}),` (`,c.jsx(n.code,{children:`startFrame`}),` / `,c.jsx(n.code,{children:`stopFrame`}),` / `,c.jsx(n.code,{children:`onUnmounted`}),`) для отмены устаревших `,c.jsx(n.code,{children:`requestAnimationFrame`}),` при частых нажатиях и размонтировании.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная граничная навигация`}),` — защищает `,c.jsx(n.code,{children:`set()`}),`, `,c.jsx(n.code,{children:`next()`}),`, `,c.jsx(n.code,{children:`previous()`}),`, `,c.jsx(n.code,{children:`first()`}),` и `,c.jsx(n.code,{children:`last()`}),` от выхода за границы `,c.jsx(n.code,{children:`[min, max]`}),` и от пустых диапазонов (`,c.jsx(n.code,{children:`min > max`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — проверяет `,c.jsx(n.code,{children:`isDomRuntime()`}),` перед вызовом `,c.jsx(n.code,{children:`requestAnimationFrame`}),` и запросами к DOM при переносе фокуса.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`статические-предикаты`,children:`Статические предикаты`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: Readonly<ControlProps>): boolean`}),` — Проверяет, включены ли клавиатурное управление и навигация фокуса (`,c.jsx(n.code,{children:`props?.control !== false`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует базовый контроллер входными свойствами управления и Vue-ссылкой `,c.jsx(n.code,{children:`Ref`}),` на корневой HTML-элемент контейнера.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<ControlProps> | undefined`}),` — Входные свойства компонента с необязательным флагом `,c.jsx(n.code,{children:`control`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Ссылка на корневой HTML-элемент контейнера для поиска целевых элементов фокуса в DOM.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ControlAbstract`}),` — Инициализированное базовое состояние контроллера для наследника.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import type { Ref } from 'vue'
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
`,c.jsx(n.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrBind`}),` — Возвращает `,c.jsx(n.code,{children:`{ onKeydown: this.onKeydown }`}),`, если `,c.jsx(n.code,{children:`isFocusable()`}),` возвращает `,c.jsx(n.code,{children:`true`}),`, иначе `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённое-состояние-и-абстрактный-контракт`,children:`Защищённое состояние и абстрактный контракт`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFocusable(): boolean`}),` — Проверяет доступность клавиатурного управления (по умолчанию `,c.jsx(n.code,{children:`ControlAbstract.is(this.props)`}),`). Может быть переопределён в подклассах для дополнительных условий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRtl(): boolean`}),` — Проверяет, использует ли контейнер или документ направление текста справа налево (`,c.jsx(n.code,{children:`rtl`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getIndex(): number`}),` — Возвращает текущий активный индекс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getMin(): number`}),` — Возвращает минимально доступный индекс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getMax(): number`}),` — Возвращает максимально доступный индекс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getSelector(index: number): string`}),` — Возвращает CSS-селектор DOM-элемента для указанного `,c.jsx(n.code,{children:`index`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract setIndex(index: number): void`}),` — Устанавливает активный индекс во внутреннем состоянии компонента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`методы-навигации-и-фокуса`,children:`Методы навигации и фокуса`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(index: number): void`}),` — Вызывает `,c.jsx(n.code,{children:`setIndex(index)`}),` и переносит DOM-фокус через `,c.jsx(n.code,{children:`focus(index)`}),`, если `,c.jsx(n.code,{children:`index`}),` находится в диапазоне `,c.jsx(n.code,{children:`[getMin(), getMax()]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus(index?: number): void`}),` — Планирует отменяемый кадр анимации через `,c.jsx(n.code,{children:`startFrame`}),` (при `,c.jsx(n.code,{children:`isDomRuntime() === true`}),`), находит элемент по `,c.jsx(n.code,{children:`getSelector(index ?? getIndex())`}),` внутри `,c.jsx(n.code,{children:`element`}),` и вызывает `,c.jsx(n.code,{children:`.focus()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first(): void`}),` — Переходит и переносит фокус на `,c.jsx(n.code,{children:`getMin()`}),` через `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`last(): void`}),` — Переходит и переносит фокус на `,c.jsx(n.code,{children:`getMax()`}),` через `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`next(): void`}),` — Переходит к `,c.jsx(n.code,{children:`getIndex() + 1`}),` и переносит фокус через `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`previous(): void`}),` — Переходит к `,c.jsx(n.code,{children:`getIndex() - 1`}),` и переносит фокус через `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onKeydown(event: KeyboardEvent): void`}),` — Привязанный обработчик клавиш `,c.jsx(n.code,{children:`ArrowRight`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`Home`}),` и `,c.jsx(n.code,{children:`End`}),` (учитывает `,c.jsx(n.code,{children:`isRtl()`}),`, игнорирует `,c.jsx(n.code,{children:`event.isComposing`}),` и `,c.jsx(n.code,{children:`!isFocusable()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`controlprops`,children:`ControlProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`control?: boolean`}),` — Включает или отключает клавиатурное управление и навигацию фокуса (по умолчанию включено, если не задано `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-и-интеграция-с-ленивой-загрузкой`,children:`Архитектура и интеграция с ленивой загрузкой`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ControlAbstract`}),` спроектирован для совместной работы с системой ленивой инициализации `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(n.code,{children:`canCreate`}),` + `,c.jsx(n.code,{children:`callInstance`}),`):`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивое создание`}),`: зарегистрируйте подкласс в `,c.jsx(n.code,{children:`constructorItems`}),` с условием `,c.jsx(n.code,{children:`canCreate: () => SubClass.is(this.props)`}),`. Если `,c.jsx(n.code,{children:`control`}),` равен `,c.jsx(n.code,{children:`false`}),` (или не выполнено условие подкласса), экземпляр контроллера не создаётся в памяти.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивное отключение`}),`: запрашивайте `,c.jsx(n.code,{children:`binds`}),` через `,c.jsx(n.code,{children:`this.callInstance('focus', item => item.binds, {})`}),`. Если `,c.jsx(n.code,{children:`props.control`}),` изначально `,c.jsx(n.code,{children:`true`}),`, а затем меняется на `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`isFocusable()`}),` динамически вернёт `,c.jsx(n.code,{children:`false`}),`, и `,c.jsx(n.code,{children:`binds`}),` отдаст `,c.jsx(n.code,{children:`{}`}),` для снятия `,c.jsx(n.code,{children:`onKeydown`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};