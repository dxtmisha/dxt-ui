import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/EventClickInclude - Обработка кликов, клавиатуры и роутера`}),`
`,c.jsx(n.h1,{id:`класс-eventclickinclude`,children:`Класс EventClickInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`EventClickInclude`}),` — это `,c.jsx(n.strong,{children:`утилитарный класс подключения`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, отвечающий за унифицированную обработку кликов мыши, активации с клавиатуры (`,c.jsx(n.code,{children:`Enter`}),` и `,c.jsx(n.code,{children:`Space`}),`), навигации через `,c.jsx(n.code,{children:`RouterItemRef`}),`, формирования `,c.jsx(n.code,{children:`href`}),` и генерации стандартизированных событий `,c.jsx(n.code,{children:`click`}),` и `,c.jsx(n.code,{children:`clickLite`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый объект привязок`}),` — геттер `,c.jsx(n.code,{children:`binds`}),` объединяет `,c.jsx(n.code,{children:`href`}),`, `,c.jsx(n.code,{children:`onClick`}),` и `,c.jsx(n.code,{children:`onKeydown`}),` в один объект для привязки на корневой элемент компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с роутером и ссылками`}),` — геттер `,c.jsx(n.code,{children:`href`}),` разрешает непустые строки, объекты с `,c.jsx(n.code,{children:`path`}),` и именованные маршруты через Vue Router. Для строки или объекта с `,c.jsx(n.code,{children:`path`}),` запасным значением при отсутствии роутера служит `,c.jsx(n.code,{children:`props.href`}),`. При клике навигацию по `,c.jsx(n.code,{children:`to`}),` выполняет `,c.jsx(n.code,{children:`RouterItemRef.push(to)`}),` с вызовом `,c.jsx(n.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита вложенных ссылок`}),` — метод `,c.jsx(n.code,{children:`isTargetHref`}),` определяет клики и нажатия по элементу `,c.jsx(n.code,{children:`<a>`}),`, чей `,c.jsx(n.code,{children:`href`}),` совпадает с `,c.jsx(n.code,{children:`props.href`}),` (при отсутствии `,c.jsx(n.code,{children:`props.to`}),`), позволяя браузеру выполнить нативный переход без дублирования событий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Учёт активности и режима «только для чтения»`}),` — лениво запрашивает коллбэк `,c.jsx(n.code,{children:`enabled`}),` (`,c.jsx(n.code,{children:`EnabledInclude`}),`) при каждом взаимодействии, блокирует отключённые элементы (`,c.jsx(n.code,{children:`preventDefault()`}),`) и разрешает клики по `,c.jsx(n.code,{children:`icon-trailing`}),` в режиме `,c.jsx(n.code,{children:`readonly`}),` (`,c.jsx(n.code,{children:`!isDisabled`}),` и `,c.jsx(n.code,{children:`!isEnabled`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Извлечение значения и типа цели`}),` — считывает `,c.jsx(n.code,{children:`data-event-type`}),` с ближайшего родительского элемента (по умолчанию `,c.jsx(n.code,{children:`'click'`}),`) и сохраняет ложноподобные значения (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`) за счёт оператора `,c.jsx(n.code,{children:`??`}),` (`,c.jsx(n.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита IME при вводе`}),` — `,c.jsx(n.code,{children:`onKeydown`}),` использует `,c.jsx(n.code,{children:`isEnter(event)`}),`, автоматически игнорируя нажатия `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` во время активной IME-композиции (`,c.jsx(n.code,{children:`event.isComposing`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует обработчик кликов необязательными свойствами компонента, ленивым геттером состояния активности и функцией вызова событий.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: EventClickProps`}),` — Необязательные входные свойства компонента (`,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`href`}),`, `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`detail`}),`, `,c.jsx(n.code,{children:`index`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enabled?: () => EnabledInclude | undefined`}),` — Необязательный ленивый коллбэк, возвращающий активный экземпляр `,c.jsx(n.code,{children:`EnabledInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<EventClickEmits>`}),` — Необязательная функция эмитов компонента для вызова `,c.jsx(n.code,{children:`click`}),` и `,c.jsx(n.code,{children:`clickLite`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`EventClickInclude`}),` — Инициализированный экземпляр обработчика кликов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EnabledInclude, EventClickInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(props)
const eventClick = new EventClickInclude(
  props,
  () => enabled,
  emits
)
`})}),`
`,c.jsx(n.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrHrefProps & { onClick: (event: MouseEvent, options?: EventClickValue) => void; onKeydown: (event: KeyboardEvent, options?: EventClickValue) => void }`}),` — Возвращает `,c.jsx(n.code,{children:`{ ...this.href, onClick: this.onClick, onKeydown: this.onKeydown }`}),` для привязки к корневому элементу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get expose(): EventClickExpose`}),` — Возвращает `,c.jsx(n.code,{children:`{ getValue: () => this.getValue(), getDetail: () => this.props?.detail }`}),` для интеграции с `,c.jsx(n.code,{children:`defineExpose`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get href(): ConstrHrefProps`}),` — Разрешает строковый `,c.jsx(n.code,{children:`to`}),` и объекты с `,c.jsx(n.code,{children:`path`}),` через `,c.jsx(n.code,{children:`router.resolve(to).href`}),`, а при отсутствии роутера использует `,c.jsx(n.code,{children:`props.href`}),`. Для именованного объекта маршрута возвращает `,c.jsx(n.code,{children:`RouterItemRef.rawToHref(to)`}),`, в остальных случаях — `,c.jsx(n.code,{children:`{ href: this.props?.href }`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обработчики-событий`,children:`Обработчики событий`}),`
`,c.jsx(n.h4,{id:`onclick`,children:c.jsx(n.code,{children:`onClick`})}),`
`,c.jsxs(n.p,{children:[`Обрабатывает клики мыши (и перенаправленные активации с клавиатуры): отменяет действие по умолчанию при отключении или если переход по ссылке недоступен (readonly, loading), вызывает эмит с переданными `,c.jsx(n.code,{children:`options`}),`, выполняет `,c.jsx(n.code,{children:`RouterItemRef.push(to)`}),` при активности, пропускает нативные переходы по совпадающему `,c.jsx(n.code,{children:`<a href>`}),` или определяет `,c.jsx(n.code,{children:`data-event-type`}),` и вызывает `,c.jsx(n.code,{children:`click`}),` и `,c.jsx(n.code,{children:`clickLite`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: MouseEvent`}),` — Нативное событие мыши (или перенаправленное событие клавиатуры).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventClickValue`}),` — Необязательная заранее сформированная полезная нагрузка, обходящая стандартное определение цели и роутера.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventClick.onClick(mouseEvent, {
  type: 'custom',
  value: 'item-1',
  detail: { source: 'menu' }
})
`})}),`
`,c.jsx(n.h4,{id:`onkeydown`,children:c.jsx(n.code,{children:`onKeydown`})}),`
`,c.jsxs(n.p,{children:[`Обрабатывает клавиатурную активацию на не-нативных интерактивных элементах: завершается досрочно при отключении или совпадении с нативной ссылкой `,c.jsx(n.code,{children:`<a href>`}),`, а при нажатии `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` (вне IME-композиции) вызывает `,c.jsx(n.code,{children:`onClick`}),` и отменяет действие браузера по умолчанию. Клавиши, нажатые в `,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`textarea`}),`, `,c.jsx(n.code,{children:`select`}),`, `,c.jsx(n.code,{children:`button`}),`, ссылке или элементе `,c.jsx(n.code,{children:`contenteditable`}),` внутри слушающего элемента, пропускаются, поэтому эти элементы сохраняют нативное поведение.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: KeyboardEvent`}),` — Нативное событие клавиатуры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventClickValue`}),` — Необязательная полезная нагрузка, передаваемая в `,c.jsx(n.code,{children:`onClick`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventClick.onKeydown(keyboardEvent)
`})}),`
`,c.jsx(n.h3,{id:`проброс-событий-дочерних-компонентов`,children:`Проброс событий дочерних компонентов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onClickTo(options: EventClickValue): void`}),` — Повторно генерирует переход по маршруту дочернего компонента как `,c.jsx(n.code,{children:`clickTo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getForwardBinds(event): { onClick, onClickTo }`}),` — Возвращает обработчики для дочернего компонента, чтобы его клик и переход по маршруту генерировались повторно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static forward(emits, name: string, event: MouseEvent, options: EventClickValue): void`}),` — Повторно генерирует клик дочернего компонента как `,c.jsx(n.code,{children:`<name>`}),` и `,c.jsx(n.code,{children:`<name>Lite`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static forwardTo(emits, name: string, options: EventClickValue): void`}),` — Повторно генерирует переход по маршруту дочернего компонента как `,c.jsx(n.code,{children:`<name>To`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`eventclickprops`,children:`EventClickProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to?: string | RouteLocationRaw`}),` — Цель навигации, передаваемая в `,c.jsx(n.code,{children:`RouterItemRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`href?: string`}),` — Статический URL для привязки ссылки и проверки вложенного `,c.jsx(n.code,{children:`<a>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: EventClickValue['value']`}),` — Основное значение компонента для событий и `,c.jsx(n.code,{children:`expose.getValue()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: EventClickValue['detail']`}),` — Дополнительные метаданные события (`,c.jsx(n.code,{children:`Record<string, any> | undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: number | string`}),` — Запасной идентификатор, возвращаемый при отсутствии `,c.jsx(n.code,{children:`props.value`}),` (`,c.jsx(n.code,{children:`undefined`}),` или `,c.jsx(n.code,{children:`null`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`eventclickvalue`,children:`EventClickValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Определённое значение атрибута `,c.jsx(n.code,{children:`data-event-type`}),` или `,c.jsx(n.code,{children:`'click'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: any`}),` — Итоговое значение события (`,c.jsx(n.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail: Record<string, any> | undefined`}),` — Дополнительные детали события из `,c.jsx(n.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`eventclickemits`,children:`EventClickEmits`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`click: [event: MouseEvent, value: EventClickValue]`}),` — Полное событие клика с объектом DOM-события и полезной нагрузкой.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clickLite: [value: EventClickValue]`}),` — Облегчённое событие клика, передающее только полезную нагрузку.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`eventclickexpose`,children:`EventClickExpose`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue?: () => EventClickValue['value'] | undefined`}),` — Возвращает вычисленное значение компонента или индекс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDetail?: () => EventClickValue['detail'] | undefined`}),` — Возвращает `,c.jsx(n.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`EventClickInclude`}),` обычно регистрируется в `,c.jsx(n.code,{children:`constructorItems`}),` подклассов `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` в паре с `,c.jsx(n.code,{children:`EnabledInclude`}),`, сохраняя ленивую инициализацию и слабую связанность:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { EnabledInclude, EventClickInclude } from '@dxtmisha/constructor'

export class CustomButton extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    }
  }

  get binds() {
    return {
      ...this.i('event').binds
    }
  }

  get expose() {
    return {
      ...this.i('event').expose
    }
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};