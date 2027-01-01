import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/AriaStaticInclude - Статические генераторы ARIA-атрибутов`}),`
`,c.jsx(t.h1,{id:`класс-ariastaticinclude`,children:`Класс AriaStaticInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AriaStaticInclude`}),` — это `,c.jsx(t.strong,{children:`статический утилитарный класс`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, предназначенный для формирования стандартизированных, строго типизированных объектов WAI-ARIA атрибутов (`,c.jsx(t.code,{children:`AriaList`}),`) для привязок компонентов и состояний дерева доступности.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нулевые накладные расходы на создание экземпляров`}),` — все методы являются `,c.jsx(t.code,{children:`static`}),` и возвращают обычные объекты `,c.jsx(t.code,{children:`AriaList`}),`, готовые для распаковки в `,c.jsx(t.code,{children:`get aria()`}),` или привязки VNode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единообразная нормализация булевых значений`}),` — преобразует булевы состояния виджетов в строковые литералы `,c.jsx(t.code,{children:`'true'`}),` / `,c.jsx(t.code,{children:`'false'`}),` по спецификации ARIA либо условно опускает неактивные атрибуты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Составные помощники для виджетов`}),` — предоставляет комбинированные генераторы (`,c.jsx(t.code,{children:`control`}),`, `,c.jsx(t.code,{children:`modal`}),`) для интерактивных триггеров, всплывающих окон и модальных диалогов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Недеструктивный пропуск пустых значений`}),` — методы для опциональных строк и токенов возвращают `,c.jsx(t.code,{children:`{}`}),` при пустых или `,c.jsx(t.code,{children:`undefined`}),` значениях, не перезаписывая существующие атрибуты при распаковке объекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — чистые методы без внутреннего состояния и обращений к DOM или браузерным глобалам, полностью безопасные для серверного рендеринга и гидратации Vue.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`помощники-булевых-и-числовых-значений`,children:`Помощники булевых и числовых значений`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTrueOrFalse(value?: boolean): 'true' | 'false'`}),` — Преобразует булево значение или `,c.jsx(t.code,{children:`undefined`}),` в строковый литерал ARIA `,c.jsx(t.code,{children:`'true'`}),` или `,c.jsx(t.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`valueMinMax(value?: string | number | null, min?: string | number | null, max?: string | number | null): AriaList`}),` — Возвращает атрибуты `,c.jsx(t.code,{children:`'aria-valuenow'`}),`, `,c.jsx(t.code,{children:`'aria-valuemin'`}),` и `,c.jsx(t.code,{children:`'aria-valuemax'`}),` для заданных непустых значений диапазона (сохраняя числовой `,c.jsx(t.code,{children:`0`}),`), опуская `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`''`}),` и `,c.jsx(t.code,{children:`NaN`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`роли-и-именование`,children:`Роли и именование`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`role(role?: RoleType): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ role }`}),` для непустого значения или `,c.jsx(t.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`roledescription(roledescription?: string): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-roledescription': roledescription }`}),` для непустой строки или `,c.jsx(t.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label(label?: string | number): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-label': label }`}),` для непустых строк и ненулевых чисел (пустая строка и числовой `,c.jsx(t.code,{children:`0`}),` возвращают `,c.jsx(t.code,{children:`{}`}),`; для сохранения нуля передавайте строку `,c.jsx(t.code,{children:`'0'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelledby(id?: string): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-labelledby': id }`}),` для непустой строки или `,c.jsx(t.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`describedby(id?: string): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-describedby': id }`}),` для непустой строки или `,c.jsx(t.code,{children:`{}`}),` в противном случае.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`состояния-виджетов`,children:`Состояния виджетов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`atomic(isAtomic?: boolean): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-atomic': 'true' | 'false' }`}),` для управления полнотой озвучивания динамических областей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`busy(isBusy?: boolean): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-busy': 'true' | 'false' }`}),`, сигнализируя об активном обновлении элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`checked(isChecked?: AriaList['aria-checked']): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-checked': 'true' | 'false' | 'mixed' }`}),` для флажков, радиокнопок и переключателей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disabled(isDisabled: boolean = true): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-disabled': 'true' }`}),` при `,c.jsx(t.code,{children:`isDisabled = true`}),` или `,c.jsx(t.code,{children:`{}`}),` при `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expanded(isExpanded?: boolean): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-expanded': 'true' | 'false' }`}),` для раскрывающихся триггеров и контейнеров.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hidden(isHidden: boolean = true): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-hidden': 'true' | 'false' }`}),` (по умолчанию `,c.jsx(t.code,{children:`true`}),` для декоративных элементов).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`invalid(isInvalid: AriaList['aria-invalid'] = true): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-invalid': 'true' | 'grammar' | 'spelling' }`}),` при активной ошибке или `,c.jsx(t.code,{children:`{}`}),` при `,c.jsx(t.code,{children:`false`}),` / `,c.jsx(t.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiselectable(isMultiselectable?: boolean): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-multiselectable': 'true' | 'false' }`}),` для контейнеров с множественным выбором.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pressed(isPressed?: AriaList['aria-pressed']): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-pressed': 'true' | 'false' | 'mixed' }`}),` для кнопок-переключателей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly(isReadonly: boolean = true): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-readonly': 'true' }`}),` при `,c.jsx(t.code,{children:`isReadonly = true`}),` или `,c.jsx(t.code,{children:`{}`}),` при `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected(isSelected?: boolean | null): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-selected': 'true' | 'false' }`}),` при `,c.jsx(t.code,{children:`isSelected !== undefined`}),` и `,c.jsx(t.code,{children:`isSelected !== null`}),` или `,c.jsx(t.code,{children:`{}`}),` при `,c.jsx(t.code,{children:`undefined`}),` / `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`связи-динамические-области-и-ориентация`,children:`Связи, динамические области и ориентация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activedescendant(id?: string): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-activedescendant': id }`}),` для непустой строки или `,c.jsx(t.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controls(controls?: string): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-controls': controls }`}),` для непустой строки или `,c.jsx(t.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`current(value?: AriaList['aria-current']): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-current': value }`}),` для непустых строковых токенов (`,c.jsx(t.code,{children:`'page'`}),`, `,c.jsx(t.code,{children:`'step'`}),` и др.) либо `,c.jsx(t.code,{children:`'true'`}),`/`,c.jsx(t.code,{children:`'false'`}),` для булевых значений и `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`haspopup(haspopup?: AriaList['aria-haspopup']): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-haspopup': 'true' | popupType }`}),` при активном значении или `,c.jsx(t.code,{children:`{}`}),` при `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`'false'`}),` и `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`autocomplete(value?: AriaList['aria-autocomplete']): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-autocomplete': value }`}),` — появляются ли подсказки при вводе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`live(live?: AriaList['aria-live']): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-live': live }`}),` (`,c.jsx(t.code,{children:`'off' | 'polite' | 'assertive'`}),`) при наличии значения или `,c.jsx(t.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orientation(orientation?: AriaList['aria-orientation']): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-orientation': orientation }`}),` (`,c.jsx(t.code,{children:`'horizontal' | 'vertical' | 'undefined'`}),`) при наличии значения или `,c.jsx(t.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort(sortDir?: AriaList['aria-sort'] | (string & {})): AriaList`}),` — Возвращает `,c.jsx(t.code,{children:`{ 'aria-sort': sortDir }`}),` для непустой строки или `,c.jsx(t.code,{children:`{}`}),` в противном случае.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`составные-методы`,children:`Составные методы`}),`
`,c.jsx(t.h4,{id:`control`,children:c.jsx(t.code,{children:`control`})}),`
`,c.jsxs(t.p,{children:[`Формирует составной объект ARIA-атрибутов (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`aria-controls`}),`, `,c.jsx(t.code,{children:`aria-haspopup`}),`, `,c.jsx(t.code,{children:`aria-expanded`}),`) для интерактивных элементов управления и триггеров.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Идентификатор элемента-триггера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controls?: string`}),` — Идентификатор управляемого всплывающего элемента или панели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`haspopup?: AriaList['aria-haspopup']`}),` — Тип всплывающего окна (`,c.jsx(t.code,{children:`'menu'`}),`, `,c.jsx(t.code,{children:`'dialog'`}),`, `,c.jsx(t.code,{children:`'listbox'`}),` и др.) или булево значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expanded?: boolean`}),` — Флаг развёрнутого состояния управляемого элемента.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AriaList`}),` — Составной объект ARIA-атрибутов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AriaStaticInclude } from '@dxtmisha/constructor'

const triggerAria = AriaStaticInclude.control(
  'menu-trigger',
  'menu-panel',
  'menu',
  true
)
// { id: 'menu-trigger', 'aria-controls': 'menu-panel', 'aria-haspopup': 'menu', 'aria-expanded': 'true' }
`})}),`
`,c.jsx(t.h4,{id:`ariamodal`,children:c.jsx(t.code,{children:`ariaModal`})}),`
`,c.jsxs(t.p,{children:[`Возвращает `,c.jsx(t.code,{children:`{ 'aria-modal': 'true' }`}),` при `,c.jsx(t.code,{children:`isModal = true`}),` или `,c.jsx(t.code,{children:`{}`}),` при `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModal: boolean = true`}),` — Ограничивает ли диалоговое окно взаимодействие своим содержимым.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AriaList`}),` — Объект с атрибутом `,c.jsx(t.code,{children:`aria-modal`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const modalAttr = AriaStaticInclude.ariaModal(true)
// { 'aria-modal': 'true' }
`})}),`
`,c.jsx(t.h4,{id:`modal`,children:c.jsx(t.code,{children:`modal`})}),`
`,c.jsxs(t.p,{children:[`Формирует составной объект ARIA-атрибутов (`,c.jsx(t.code,{children:`aria-modal`}),`, `,c.jsx(t.code,{children:`aria-labelledby`}),`, `,c.jsx(t.code,{children:`aria-describedby`}),`) для модальных окон и диалоговых областей.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModal: boolean = true`}),` — Является ли окно модальным.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ariaLabelledby?: string`}),` — Идентификатор элемента заголовка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ariaDescribedby?: string`}),` — Идентификатор элемента описания.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AriaList`}),` — Составной объект ARIA-атрибутов модального окна.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const dialogAria = AriaStaticInclude.modal(
  true,
  'dialog-title',
  'dialog-description'
)
// { 'aria-modal': 'true', 'aria-labelledby': 'dialog-title', 'aria-describedby': 'dialog-description' }
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`arialist`,children:`AriaList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-label'?: string`}),` — Строка доступного имени элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-labelledby'?: string`}),` — Идентификатор элемента-метки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-describedby'?: string`}),` — Идентификатор элемента-описания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-controls'?: string`}),` — Идентификатор управляемого элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-expanded'?: AriaTrueOrFalse`}),` — Состояние развёрнутости управляемого элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-haspopup'?: AriaTrueOrFalse | 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid'`}),` — Тип всплывающего окна, открываемого элементом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-modal'?: AriaTrueOrFalse`}),` — Признак модального окна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'role'?: RoleType`}),` — Семантическая ARIA-роль элемента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-использования`,children:`Архитектура использования`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AriaStaticInclude`}),` предназначен для композиции внутри геттера `,c.jsx(t.code,{children:`get aria(): AriaList`}),` в классах-конструкторах совместно с динамическими `,c.jsx(t.code,{children:`Include`}),`-классами:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AriaStaticInclude, type AriaList } from '@dxtmisha/constructor'

export class CustomButton {
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('button'),
      ...AriaStaticInclude.label(this.props.ariaLabel),
      ...AriaStaticInclude.disabled(Boolean(this.props.disabled)),
      ...AriaStaticInclude.pressed(this.isPressed)
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};