import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/EventClickInclude - Обработка кликов, клавиатуры и роутера`}),`
`,c.jsx(t.h1,{id:`класс-eventclickinclude`,children:`Класс EventClickInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`EventClickInclude`}),` — это `,c.jsx(t.strong,{children:`утилитарный класс подключения`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, отвечающий за унифицированную обработку кликов мыши, активации с клавиатуры (`,c.jsx(t.code,{children:`Enter`}),` и `,c.jsx(t.code,{children:`Space`}),`), навигации через `,c.jsx(t.code,{children:`RouterItemRef`}),`, формирования `,c.jsx(t.code,{children:`href`}),` и генерации стандартизированных событий `,c.jsx(t.code,{children:`click`}),` и `,c.jsx(t.code,{children:`clickLite`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый объект привязок`}),` — геттер `,c.jsx(t.code,{children:`binds`}),` объединяет `,c.jsx(t.code,{children:`href`}),`, `,c.jsx(t.code,{children:`onClick`}),` и `,c.jsx(t.code,{children:`onKeydown`}),` в один объект для привязки на корневой элемент компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с роутером и ссылками`}),` — геттер `,c.jsx(t.code,{children:`href`}),` разрешает непустые строки, объекты с `,c.jsx(t.code,{children:`path`}),` и именованные маршруты через Vue Router. Для строки или объекта с `,c.jsx(t.code,{children:`path`}),` запасным значением при отсутствии роутера служит `,c.jsx(t.code,{children:`props.href`}),`. При клике навигацию по `,c.jsx(t.code,{children:`to`}),` выполняет `,c.jsx(t.code,{children:`RouterItemRef.push(to)`}),` с вызовом `,c.jsx(t.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита вложенных ссылок`}),` — метод `,c.jsx(t.code,{children:`isTargetHref`}),` определяет клики и нажатия по элементу `,c.jsx(t.code,{children:`<a>`}),`, чей `,c.jsx(t.code,{children:`href`}),` совпадает с `,c.jsx(t.code,{children:`props.href`}),` (при отсутствии `,c.jsx(t.code,{children:`props.to`}),`), позволяя браузеру выполнить нативный переход без дублирования событий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Учёт активности и режима «только для чтения»`}),` — лениво запрашивает коллбэк `,c.jsx(t.code,{children:`enabled`}),` (`,c.jsx(t.code,{children:`EnabledInclude`}),`) при каждом взаимодействии, блокирует отключённые элементы (`,c.jsx(t.code,{children:`preventDefault()`}),`) и разрешает клики по `,c.jsx(t.code,{children:`icon-trailing`}),` в режиме `,c.jsx(t.code,{children:`readonly`}),` (`,c.jsx(t.code,{children:`!isDisabled`}),` и `,c.jsx(t.code,{children:`!isEnabled`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Извлечение значения и типа цели`}),` — считывает `,c.jsx(t.code,{children:`data-event-type`}),` с ближайшего родительского элемента (по умолчанию `,c.jsx(t.code,{children:`'click'`}),`) и сохраняет ложноподобные значения (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`) за счёт оператора `,c.jsx(t.code,{children:`??`}),` (`,c.jsx(t.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита IME при вводе`}),` — `,c.jsx(t.code,{children:`onKeydown`}),` использует `,c.jsx(t.code,{children:`isEnter(event)`}),`, автоматически игнорируя нажатия `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` во время активной IME-композиции (`,c.jsx(t.code,{children:`event.isComposing`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует обработчик кликов необязательными свойствами компонента, ленивым геттером состояния активности и функцией вызова событий.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: EventClickProps`}),` — Необязательные входные свойства компонента (`,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`href`}),`, `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`detail`}),`, `,c.jsx(t.code,{children:`index`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enabled?: () => EnabledInclude | undefined`}),` — Необязательный ленивый коллбэк, возвращающий активный экземпляр `,c.jsx(t.code,{children:`EnabledInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<EventClickEmits>`}),` — Необязательная функция эмитов компонента для вызова `,c.jsx(t.code,{children:`click`}),` и `,c.jsx(t.code,{children:`clickLite`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`EventClickInclude`}),` — Инициализированный экземпляр обработчика кликов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EnabledInclude, EventClickInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(props)
const eventClick = new EventClickInclude(
  props,
  () => enabled,
  emits
)
`})}),`
`,c.jsx(t.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrHrefProps & { onClick: (event: MouseEvent, options?: EventClickValue) => void; onKeydown: (event: KeyboardEvent, options?: EventClickValue) => void }`}),` — Возвращает `,c.jsx(t.code,{children:`{ ...this.href, onClick: this.onClick, onKeydown: this.onKeydown }`}),` для привязки к корневому элементу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get expose(): EventClickExpose`}),` — Возвращает `,c.jsx(t.code,{children:`{ getValue: () => this.getValue(), getDetail: () => this.props?.detail }`}),` для интеграции с `,c.jsx(t.code,{children:`defineExpose`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get href(): ConstrHrefProps`}),` — Разрешает строковый `,c.jsx(t.code,{children:`to`}),` и объекты с `,c.jsx(t.code,{children:`path`}),` через `,c.jsx(t.code,{children:`router.resolve(to).href`}),`, а при отсутствии роутера использует `,c.jsx(t.code,{children:`props.href`}),`. Для именованного объекта маршрута возвращает `,c.jsx(t.code,{children:`RouterItemRef.rawToHref(to)`}),`, в остальных случаях — `,c.jsx(t.code,{children:`{ href: this.props?.href }`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`обработчики-событий`,children:`Обработчики событий`}),`
`,c.jsx(t.h4,{id:`onclick`,children:c.jsx(t.code,{children:`onClick`})}),`
`,c.jsxs(t.p,{children:[`Обрабатывает клики мыши (и перенаправленные активации с клавиатуры): отменяет действие по умолчанию при отключении или если переход по ссылке недоступен (readonly, loading), вызывает эмит с переданными `,c.jsx(t.code,{children:`options`}),`, выполняет `,c.jsx(t.code,{children:`RouterItemRef.push(to)`}),` при активности, пропускает нативные переходы по совпадающему `,c.jsx(t.code,{children:`<a href>`}),` или определяет `,c.jsx(t.code,{children:`data-event-type`}),` и вызывает `,c.jsx(t.code,{children:`click`}),` и `,c.jsx(t.code,{children:`clickLite`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: MouseEvent`}),` — Нативное событие мыши (или перенаправленное событие клавиатуры).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventClickValue`}),` — Необязательная заранее сформированная полезная нагрузка, обходящая стандартное определение цели и роутера.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventClick.onClick(mouseEvent, {
  type: 'custom',
  value: 'item-1',
  detail: { source: 'menu' }
})
`})}),`
`,c.jsx(t.h4,{id:`onkeydown`,children:c.jsx(t.code,{children:`onKeydown`})}),`
`,c.jsxs(t.p,{children:[`Обрабатывает клавиатурную активацию на не-нативных интерактивных элементах: завершается досрочно при отключении или совпадении с нативной ссылкой `,c.jsx(t.code,{children:`<a href>`}),`, а при нажатии `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` (вне IME-композиции) вызывает `,c.jsx(t.code,{children:`onClick`}),` и отменяет действие браузера по умолчанию. Клавиши, нажатые в `,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`textarea`}),`, `,c.jsx(t.code,{children:`select`}),`, `,c.jsx(t.code,{children:`button`}),`, ссылке или элементе `,c.jsx(t.code,{children:`contenteditable`}),` внутри слушающего элемента, пропускаются, поэтому эти элементы сохраняют нативное поведение.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: KeyboardEvent`}),` — Нативное событие клавиатуры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventClickValue`}),` — Необязательная полезная нагрузка, передаваемая в `,c.jsx(t.code,{children:`onClick`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventClick.onKeydown(keyboardEvent)
`})}),`
`,c.jsx(t.h3,{id:`проброс-событий-дочерних-компонентов`,children:`Проброс событий дочерних компонентов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onClickTo(options: EventClickValue): void`}),` — Повторно генерирует переход по маршруту дочернего компонента как `,c.jsx(t.code,{children:`clickTo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getForwardBinds(event): { onClick, onClickTo }`}),` — Возвращает обработчики для дочернего компонента, чтобы его клик и переход по маршруту генерировались повторно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static forward(emits, name: string, event: MouseEvent, options: EventClickValue): void`}),` — Повторно генерирует клик дочернего компонента как `,c.jsx(t.code,{children:`<name>`}),` и `,c.jsx(t.code,{children:`<name>Lite`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static forwardTo(emits, name: string, options: EventClickValue): void`}),` — Повторно генерирует переход по маршруту дочернего компонента как `,c.jsx(t.code,{children:`<name>To`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`eventclickprops`,children:`EventClickProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to?: string | RouteLocationRaw`}),` — Цель навигации, передаваемая в `,c.jsx(t.code,{children:`RouterItemRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`href?: string`}),` — Статический URL для привязки ссылки и проверки вложенного `,c.jsx(t.code,{children:`<a>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: EventClickValue['value']`}),` — Основное значение компонента для событий и `,c.jsx(t.code,{children:`expose.getValue()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: EventClickValue['detail']`}),` — Дополнительные метаданные события (`,c.jsx(t.code,{children:`Record<string, any> | undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: number | string`}),` — Запасной идентификатор, возвращаемый при отсутствии `,c.jsx(t.code,{children:`props.value`}),` (`,c.jsx(t.code,{children:`undefined`}),` или `,c.jsx(t.code,{children:`null`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`eventclickvalue`,children:`EventClickValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Определённое значение атрибута `,c.jsx(t.code,{children:`data-event-type`}),` или `,c.jsx(t.code,{children:`'click'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: any`}),` — Итоговое значение события (`,c.jsx(t.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail: Record<string, any> | undefined`}),` — Дополнительные детали события из `,c.jsx(t.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`eventclickemits`,children:`EventClickEmits`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`click: [event: MouseEvent, value: EventClickValue]`}),` — Полное событие клика с объектом DOM-события и полезной нагрузкой.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clickLite: [value: EventClickValue]`}),` — Облегчённое событие клика, передающее только полезную нагрузку.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`eventclickexpose`,children:`EventClickExpose`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue?: () => EventClickValue['value'] | undefined`}),` — Возвращает вычисленное значение компонента или индекс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDetail?: () => EventClickValue['detail'] | undefined`}),` — Возвращает `,c.jsx(t.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`EventClickInclude`}),` обычно регистрируется в `,c.jsx(t.code,{children:`constructorItems`}),` подклассов `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` в паре с `,c.jsx(t.code,{children:`EnabledInclude`}),`, сохраняя ленивую инициализацию и слабую связанность:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};