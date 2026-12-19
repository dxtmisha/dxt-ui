import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/EnabledInclude - Состояние интерактивной активности`}),`
`,c.jsx(n.h1,{id:`класс-enabledinclude`,children:`Класс EnabledInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`EnabledInclude`}),` — это `,c.jsx(n.strong,{children:`утилитарный класс подключения`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, предназначенный для централизованного управления состоянием интерактивной активности компонента. Он объединяет свойства `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),`, необязательный флаг `,c.jsx(n.code,{children:`dynamic`}),` и ленивое состояние загрузки `,c.jsx(n.code,{children:`ProgressInclude`}),` в единые геттеры и WAI-ARIA привязки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единое вычисление доступности`}),` — геттер `,c.jsx(n.code,{children:`isEnabled`}),` проверяет `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),`, ленивый вызов `,c.jsx(n.code,{children:`progress?.()?.is`}),` и `,c.jsx(n.code,{children:`isDynamic`}),` с коротким замыканием, не вызывая геттер прогресса, если компонент уже отключён или в режиме «только для чтения».`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контроль динамического режима`}),` — геттер `,c.jsx(n.code,{children:`isDynamic`}),` различает отсутствие ключа `,c.jsx(n.code,{children:`dynamic`}),` в `,c.jsx(n.code,{children:`props`}),` (активно по умолчанию) и явное наличие свойства `,c.jsx(n.code,{children:`dynamic`}),` (`,c.jsx(n.code,{children:`false`}),` или `,c.jsx(n.code,{children:`undefined`}),` отключают интерактивность).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с WAI-ARIA`}),` — геттер `,c.jsx(n.code,{children:`aria`}),` делегирует в `,c.jsx(n.code,{children:`AriaStaticInclude.disabled(!this.isEnabled)`}),`, возвращая `,c.jsx(n.code,{children:`{ 'aria-disabled': 'true' }`}),` при неактивности или `,c.jsx(n.code,{children:`{}`}),` при активности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Удобство привязки HTML-атрибутов`}),` — `,c.jsx(n.code,{children:`isDisabledOrUndefined`}),` возвращает `,c.jsx(n.code,{children:`true`}),` при отключении и `,c.jsx(n.code,{children:`undefined`}),` в остальных случаях, предотвращая вывод лишнего атрибута `,c.jsx(n.code,{children:`disabled="false"`}),` в DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — опирается исключительно на чтение свойств и `,c.jsx(n.code,{children:`AriaStaticInclude`}),` без зависимостей от глобальных объектов браузера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует менеджер интерактивной активности входными свойствами компонента и необязательным ленивым коллбэком, возвращающим экземпляр `,c.jsx(n.code,{children:`ProgressInclude`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: EnabledProps & { dynamic?: boolean }`}),` — Реактивные свойства компонента, содержащие `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),` и необязательное свойство `,c.jsx(n.code,{children:`dynamic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`progress?: () => ProgressInclude | undefined`}),` — Необязательный ленивый геттер, возвращающий активный помощник `,c.jsx(n.code,{children:`ProgressInclude`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`EnabledInclude`}),` — Инициализированный экземпляр менеджера состояния активности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EnabledInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(
  props,
  () => callInstance('progress', item => item)
)
`})}),`
`,c.jsx(n.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get aria(): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`AriaStaticInclude.disabled(!this.isEnabled)`}),` (`,c.jsx(n.code,{children:`{ 'aria-disabled': 'true' }`}),` при неактивности или `,c.jsx(n.code,{children:`{}`}),` при активности).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isDisabled(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`props.disabled`}),` истинно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isDisabledOrUndefined(): boolean | undefined`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),` при `,c.jsx(n.code,{children:`isDisabled === true`}),`, иначе `,c.jsx(n.code,{children:`undefined`}),` для чистой привязки HTML-атрибутов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isDynamic(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если ключ `,c.jsx(n.code,{children:`'dynamic'`}),` отсутствует в `,c.jsx(n.code,{children:`props`}),` или `,c.jsx(n.code,{children:`props.dynamic`}),` истинно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isEnabled(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),` только при одновременном выполнении `,c.jsx(n.code,{children:`!props.disabled`}),`, `,c.jsx(n.code,{children:`!props.readonly`}),`, `,c.jsx(n.code,{children:`!progress?.()?.is`}),` и `,c.jsx(n.code,{children:`isDynamic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isReadonly(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`props.readonly`}),` истинно.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`enabledprops`,children:`EnabledProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly?: boolean`}),` — Переводит компонент в режим «только для чтения» (отключает интерактивность в `,c.jsx(n.code,{children:`isEnabled`}),` без установки `,c.jsx(n.code,{children:`isDisabled`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disabled?: boolean`}),` — Полностью отключает компонент.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`EnabledInclude`}),` обычно регистрируется в `,c.jsx(n.code,{children:`constructorItems`}),` подклассов `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` и передаётся через коллбэк в помощники взаимодействия, такие как `,c.jsx(n.code,{children:`EventClickInclude`}),` и `,c.jsx(n.code,{children:`RippleInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { EnabledInclude, EventClickInclude, RippleInclude } from '@dxtmisha/constructor'

export class CustomButton extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [
        this.props,
        () => this.callInstance('progress', item => item)
      ]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    },
    ripple: {
      item: RippleInclude,
      canCreate: () => RippleInclude.is(this.props),
      parameters: () => [
        this.naming,
        () => this.i('enabled'),
        this.components
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};