import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/EnabledInclude - Состояние интерактивной активности`}),`
`,c.jsx(t.h1,{id:`класс-enabledinclude`,children:`Класс EnabledInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`EnabledInclude`}),` — это `,c.jsx(t.strong,{children:`утилитарный класс подключения`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, предназначенный для централизованного управления состоянием интерактивной активности компонента. Он объединяет свойства `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`readonly`}),`, необязательный флаг `,c.jsx(t.code,{children:`dynamic`}),` и ленивое состояние загрузки `,c.jsx(t.code,{children:`ProgressInclude`}),` в единые геттеры и WAI-ARIA привязки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единое вычисление доступности`}),` — геттер `,c.jsx(t.code,{children:`isEnabled`}),` проверяет `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`readonly`}),`, ленивый вызов `,c.jsx(t.code,{children:`progress?.()?.is`}),` и `,c.jsx(t.code,{children:`isDynamic`}),` с коротким замыканием, не вызывая геттер прогресса, если компонент уже отключён или в режиме «только для чтения».`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контроль динамического режима`}),` — геттер `,c.jsx(t.code,{children:`isDynamic`}),` различает отсутствие ключа `,c.jsx(t.code,{children:`dynamic`}),` в `,c.jsx(t.code,{children:`props`}),` (активно по умолчанию) и явное наличие свойства `,c.jsx(t.code,{children:`dynamic`}),` (`,c.jsx(t.code,{children:`false`}),` или `,c.jsx(t.code,{children:`undefined`}),` отключают интерактивность).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с WAI-ARIA`}),` — геттер `,c.jsx(t.code,{children:`aria`}),` делегирует в `,c.jsx(t.code,{children:`AriaStaticInclude.disabled(!this.isEnabled)`}),`, возвращая `,c.jsx(t.code,{children:`{ 'aria-disabled': 'true' }`}),` при неактивности или `,c.jsx(t.code,{children:`{}`}),` при активности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Удобство привязки HTML-атрибутов`}),` — `,c.jsx(t.code,{children:`isDisabledOrUndefined`}),` возвращает `,c.jsx(t.code,{children:`true`}),` при отключении и `,c.jsx(t.code,{children:`undefined`}),` в остальных случаях, предотвращая вывод лишнего атрибута `,c.jsx(t.code,{children:`disabled="false"`}),` в DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — опирается исключительно на чтение свойств и `,c.jsx(t.code,{children:`AriaStaticInclude`}),` без зависимостей от глобальных объектов браузера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует менеджер интерактивной активности входными свойствами компонента и необязательным ленивым коллбэком, возвращающим экземпляр `,c.jsx(t.code,{children:`ProgressInclude`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: EnabledProps & { dynamic?: boolean }`}),` — Реактивные свойства компонента, содержащие `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`readonly`}),` и необязательное свойство `,c.jsx(t.code,{children:`dynamic`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`progress?: () => ProgressInclude | undefined`}),` — Необязательный ленивый геттер, возвращающий активный помощник `,c.jsx(t.code,{children:`ProgressInclude`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`EnabledInclude`}),` — Инициализированный экземпляр менеджера состояния активности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EnabledInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(
  props,
  () => callInstance('progress', item => item)
)
`})}),`
`,c.jsx(t.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get aria(): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`AriaStaticInclude.disabled(!this.isEnabled)`}),` (`,c.jsx(t.code,{children:`{ 'aria-disabled': 'true' }`}),` при неактивности или `,c.jsx(t.code,{children:`{}`}),` при активности).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get isDisabled(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`props.disabled`}),` истинно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get isDisabledOrUndefined(): boolean | undefined`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),` при `,c.jsx(t.code,{children:`isDisabled === true`}),`, иначе `,c.jsx(t.code,{children:`undefined`}),` для чистой привязки HTML-атрибутов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get isDynamic(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если ключ `,c.jsx(t.code,{children:`'dynamic'`}),` отсутствует в `,c.jsx(t.code,{children:`props`}),` или `,c.jsx(t.code,{children:`props.dynamic`}),` истинно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get isEnabled(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),` только при одновременном выполнении `,c.jsx(t.code,{children:`!props.disabled`}),`, `,c.jsx(t.code,{children:`!props.readonly`}),`, `,c.jsx(t.code,{children:`!progress?.()?.is`}),` и `,c.jsx(t.code,{children:`isDynamic`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get isReadonly(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`props.readonly`}),` истинно.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`enabledprops`,children:`EnabledProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly?: boolean`}),` — Переводит компонент в режим «только для чтения» (отключает интерактивность в `,c.jsx(t.code,{children:`isEnabled`}),` без установки `,c.jsx(t.code,{children:`isDisabled`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disabled?: boolean`}),` — Полностью отключает компонент.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`EnabledInclude`}),` обычно регистрируется в `,c.jsx(t.code,{children:`constructorItems`}),` подклассов `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` и передаётся через коллбэк в помощники взаимодействия, такие как `,c.jsx(t.code,{children:`EventClickInclude`}),` и `,c.jsx(t.code,{children:`RippleInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};