import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/AriaStaticInclude - Статические генераторы ARIA-атрибутов`}),`
`,c.jsx(n.h1,{id:`класс-ariastaticinclude`,children:`Класс AriaStaticInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AriaStaticInclude`}),` — это `,c.jsx(n.strong,{children:`статический утилитарный класс`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, предназначенный для формирования стандартизированных, строго типизированных объектов WAI-ARIA атрибутов (`,c.jsx(n.code,{children:`AriaList`}),`) для привязок компонентов и состояний дерева доступности.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нулевые накладные расходы на создание экземпляров`}),` — все методы являются `,c.jsx(n.code,{children:`static`}),` и возвращают обычные объекты `,c.jsx(n.code,{children:`AriaList`}),`, готовые для распаковки в `,c.jsx(n.code,{children:`get aria()`}),` или привязки VNode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единообразная нормализация булевых значений`}),` — преобразует булевы состояния виджетов в строковые литералы `,c.jsx(n.code,{children:`'true'`}),` / `,c.jsx(n.code,{children:`'false'`}),` по спецификации ARIA либо условно опускает неактивные атрибуты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Составные помощники для виджетов`}),` — предоставляет комбинированные генераторы (`,c.jsx(n.code,{children:`control`}),`, `,c.jsx(n.code,{children:`modal`}),`) для интерактивных триггеров, всплывающих окон и модальных диалогов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Недеструктивный пропуск пустых значений`}),` — методы для опциональных строк и токенов возвращают `,c.jsx(n.code,{children:`{}`}),` при пустых или `,c.jsx(n.code,{children:`undefined`}),` значениях, не перезаписывая существующие атрибуты при распаковке объекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — чистые методы без внутреннего состояния и обращений к DOM или браузерным глобалам, полностью безопасные для серверного рендеринга и гидратации Vue.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`помощники-булевых-и-числовых-значений`,children:`Помощники булевых и числовых значений`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTrueOrFalse(value?: boolean): 'true' | 'false'`}),` — Преобразует булево значение или `,c.jsx(n.code,{children:`undefined`}),` в строковый литерал ARIA `,c.jsx(n.code,{children:`'true'`}),` или `,c.jsx(n.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`valueMinMax(value?: string | number | null, min?: string | number | null, max?: string | number | null): AriaList`}),` — Возвращает атрибуты `,c.jsx(n.code,{children:`'aria-valuenow'`}),`, `,c.jsx(n.code,{children:`'aria-valuemin'`}),` и `,c.jsx(n.code,{children:`'aria-valuemax'`}),` для заданных непустых значений диапазона (сохраняя числовой `,c.jsx(n.code,{children:`0`}),`), опуская `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`''`}),` и `,c.jsx(n.code,{children:`NaN`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`роли-и-именование`,children:`Роли и именование`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`role(role?: RoleType): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ role }`}),` для непустого значения или `,c.jsx(n.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`roledescription(roledescription?: string): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-roledescription': roledescription }`}),` для непустой строки или `,c.jsx(n.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label(label?: string | number): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-label': label }`}),` для непустых строк и ненулевых чисел (пустая строка и числовой `,c.jsx(n.code,{children:`0`}),` возвращают `,c.jsx(n.code,{children:`{}`}),`; для сохранения нуля передавайте строку `,c.jsx(n.code,{children:`'0'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelledby(id?: string): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-labelledby': id }`}),` для непустой строки или `,c.jsx(n.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`describedby(id?: string): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-describedby': id }`}),` для непустой строки или `,c.jsx(n.code,{children:`{}`}),` в противном случае.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`состояния-виджетов`,children:`Состояния виджетов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`atomic(isAtomic?: boolean): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-atomic': 'true' | 'false' }`}),` для управления полнотой озвучивания динамических областей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`busy(isBusy?: boolean): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-busy': 'true' | 'false' }`}),`, сигнализируя об активном обновлении элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`checked(isChecked?: AriaList['aria-checked']): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-checked': 'true' | 'false' | 'mixed' }`}),` для флажков, радиокнопок и переключателей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disabled(isDisabled: boolean = true): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-disabled': 'true' }`}),` при `,c.jsx(n.code,{children:`isDisabled = true`}),` или `,c.jsx(n.code,{children:`{}`}),` при `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expanded(isExpanded?: boolean): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-expanded': 'true' | 'false' }`}),` для раскрывающихся триггеров и контейнеров.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hidden(isHidden: boolean = true): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-hidden': 'true' | 'false' }`}),` (по умолчанию `,c.jsx(n.code,{children:`true`}),` для декоративных элементов).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`invalid(isInvalid: AriaList['aria-invalid'] = true): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-invalid': 'true' | 'grammar' | 'spelling' }`}),` при активной ошибке или `,c.jsx(n.code,{children:`{}`}),` при `,c.jsx(n.code,{children:`false`}),` / `,c.jsx(n.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiselectable(isMultiselectable?: boolean): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-multiselectable': 'true' | 'false' }`}),` для контейнеров с множественным выбором.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pressed(isPressed?: AriaList['aria-pressed']): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-pressed': 'true' | 'false' | 'mixed' }`}),` для кнопок-переключателей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly(isReadonly: boolean = true): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-readonly': 'true' }`}),` при `,c.jsx(n.code,{children:`isReadonly = true`}),` или `,c.jsx(n.code,{children:`{}`}),` при `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected(isSelected?: boolean | null): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-selected': 'true' | 'false' }`}),` при `,c.jsx(n.code,{children:`isSelected !== undefined`}),` и `,c.jsx(n.code,{children:`isSelected !== null`}),` или `,c.jsx(n.code,{children:`{}`}),` при `,c.jsx(n.code,{children:`undefined`}),` / `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`связи-динамические-области-и-ориентация`,children:`Связи, динамические области и ориентация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activedescendant(id?: string): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-activedescendant': id }`}),` для непустой строки или `,c.jsx(n.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controls(controls?: string): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-controls': controls }`}),` для непустой строки или `,c.jsx(n.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`current(value?: AriaList['aria-current']): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-current': value }`}),` для непустых строковых токенов (`,c.jsx(n.code,{children:`'page'`}),`, `,c.jsx(n.code,{children:`'step'`}),` и др.) либо `,c.jsx(n.code,{children:`'true'`}),`/`,c.jsx(n.code,{children:`'false'`}),` для булевых значений и `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`haspopup(haspopup?: AriaList['aria-haspopup']): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-haspopup': 'true' | popupType }`}),` при активном значении или `,c.jsx(n.code,{children:`{}`}),` при `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`'false'`}),` и `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`autocomplete(value?: AriaList['aria-autocomplete']): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-autocomplete': value }`}),` — появляются ли подсказки при вводе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`live(live?: AriaList['aria-live']): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-live': live }`}),` (`,c.jsx(n.code,{children:`'off' | 'polite' | 'assertive'`}),`) при наличии значения или `,c.jsx(n.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orientation(orientation?: AriaList['aria-orientation']): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-orientation': orientation }`}),` (`,c.jsx(n.code,{children:`'horizontal' | 'vertical' | 'undefined'`}),`) при наличии значения или `,c.jsx(n.code,{children:`{}`}),` в противном случае.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort(sortDir?: AriaList['aria-sort'] | (string & {})): AriaList`}),` — Возвращает `,c.jsx(n.code,{children:`{ 'aria-sort': sortDir }`}),` для непустой строки или `,c.jsx(n.code,{children:`{}`}),` в противном случае.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`составные-методы`,children:`Составные методы`}),`
`,c.jsx(n.h4,{id:`control`,children:c.jsx(n.code,{children:`control`})}),`
`,c.jsxs(n.p,{children:[`Формирует составной объект ARIA-атрибутов (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`aria-controls`}),`, `,c.jsx(n.code,{children:`aria-haspopup`}),`, `,c.jsx(n.code,{children:`aria-expanded`}),`) для интерактивных элементов управления и триггеров.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Идентификатор элемента-триггера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controls?: string`}),` — Идентификатор управляемого всплывающего элемента или панели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`haspopup?: AriaList['aria-haspopup']`}),` — Тип всплывающего окна (`,c.jsx(n.code,{children:`'menu'`}),`, `,c.jsx(n.code,{children:`'dialog'`}),`, `,c.jsx(n.code,{children:`'listbox'`}),` и др.) или булево значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expanded?: boolean`}),` — Флаг развёрнутого состояния управляемого элемента.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AriaList`}),` — Составной объект ARIA-атрибутов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AriaStaticInclude } from '@dxtmisha/constructor'

const triggerAria = AriaStaticInclude.control(
  'menu-trigger',
  'menu-panel',
  'menu',
  true
)
// { id: 'menu-trigger', 'aria-controls': 'menu-panel', 'aria-haspopup': 'menu', 'aria-expanded': 'true' }
`})}),`
`,c.jsx(n.h4,{id:`ariamodal`,children:c.jsx(n.code,{children:`ariaModal`})}),`
`,c.jsxs(n.p,{children:[`Возвращает `,c.jsx(n.code,{children:`{ 'aria-modal': 'true' }`}),` при `,c.jsx(n.code,{children:`isModal = true`}),` или `,c.jsx(n.code,{children:`{}`}),` при `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModal: boolean = true`}),` — Ограничивает ли диалоговое окно взаимодействие своим содержимым.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AriaList`}),` — Объект с атрибутом `,c.jsx(n.code,{children:`aria-modal`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const modalAttr = AriaStaticInclude.ariaModal(true)
// { 'aria-modal': 'true' }
`})}),`
`,c.jsx(n.h4,{id:`modal`,children:c.jsx(n.code,{children:`modal`})}),`
`,c.jsxs(n.p,{children:[`Формирует составной объект ARIA-атрибутов (`,c.jsx(n.code,{children:`aria-modal`}),`, `,c.jsx(n.code,{children:`aria-labelledby`}),`, `,c.jsx(n.code,{children:`aria-describedby`}),`) для модальных окон и диалоговых областей.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModal: boolean = true`}),` — Является ли окно модальным.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ariaLabelledby?: string`}),` — Идентификатор элемента заголовка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ariaDescribedby?: string`}),` — Идентификатор элемента описания.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AriaList`}),` — Составной объект ARIA-атрибутов модального окна.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dialogAria = AriaStaticInclude.modal(
  true,
  'dialog-title',
  'dialog-description'
)
// { 'aria-modal': 'true', 'aria-labelledby': 'dialog-title', 'aria-describedby': 'dialog-description' }
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`arialist`,children:`AriaList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-label'?: string`}),` — Строка доступного имени элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-labelledby'?: string`}),` — Идентификатор элемента-метки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-describedby'?: string`}),` — Идентификатор элемента-описания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-controls'?: string`}),` — Идентификатор управляемого элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-expanded'?: AriaTrueOrFalse`}),` — Состояние развёрнутости управляемого элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-haspopup'?: AriaTrueOrFalse | 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid'`}),` — Тип всплывающего окна, открываемого элементом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-modal'?: AriaTrueOrFalse`}),` — Признак модального окна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'role'?: RoleType`}),` — Семантическая ARIA-роль элемента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-использования`,children:`Архитектура использования`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AriaStaticInclude`}),` предназначен для композиции внутри геттера `,c.jsx(n.code,{children:`get aria(): AriaList`}),` в классах-конструкторах совместно с динамическими `,c.jsx(n.code,{children:`Include`}),`-классами:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AriaStaticInclude, type AriaList } from '@dxtmisha/constructor'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};