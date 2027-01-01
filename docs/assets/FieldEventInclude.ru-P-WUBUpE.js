import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldEventInclude - Менеджер событий поля`}),`
`,c.jsx(t.h1,{id:`класс-fieldeventinclude`,children:`Класс FieldEventInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldEventInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` наследует `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` и координирует все события взаимодействия пользователя с компонентами полей. Он проверяет ограничения `,c.jsx(t.code,{children:`disabled`}),`/`,c.jsx(t.code,{children:`readonly`}),`, делегирует обновление значения в `,c.jsx(t.code,{children:`FieldValueInclude`}),`, синхронизирует состояние валидации через `,c.jsx(t.code,{children:`FieldValidationInclude`}),`, генерирует полные и облегчённые (`,c.jsx(t.code,{children:`*Lite`}),`) события вместе с обновлениями `,c.jsx(t.code,{children:`v-model`}),` через `,c.jsx(t.code,{children:`ModelInclude`}),`, а также передаёт обновлённые данные родительской форме `,c.jsx(t.code,{children:`FieldFormInclude`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый конвейер событий и модели`}),` — испускает `,c.jsx(t.code,{children:`update:value`}),` / `,c.jsx(t.code,{children:`update:modelValue`}),`, полные события с DOM-объектом (`,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`change`}),`), облегчённые события (`,c.jsx(t.code,{children:`inputLite`}),`, `,c.jsx(t.code,{children:`changeLite`}),`) и обновления формы (`,c.jsx(t.code,{children:`form.updateData`}),`) из единого диспетчера `,c.jsx(t.code,{children:`on()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Строгие проверки доступности (`,c.jsx(t.code,{children:`isEnabled()`}),`)`]}),` — блокирует обработчики изменения значения (`,c.jsx(t.code,{children:`onInput`}),`, `,c.jsx(t.code,{children:`onChange`}),`, `,c.jsx(t.code,{children:`onSelect`}),`, `,c.jsx(t.code,{children:`onChecked`}),`, `,c.jsx(t.code,{children:`onRadio`}),`, `,c.jsx(t.code,{children:`onClear`}),`, `,c.jsx(t.code,{children:`onValue`}),`), когда `,c.jsx(t.code,{children:`disabled`}),` или `,c.jsx(t.code,{children:`readonly`}),` равно `,c.jsx(t.code,{children:`true`}),`, сохраняя стандартную отправку `,c.jsx(t.code,{children:`focus`}),`/`,c.jsx(t.code,{children:`blur`}),` для полей `,c.jsx(t.code,{children:`readonly`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная интеграция с валидацией и формой`}),` — корректно работает с необязательными или возвращающими `,c.jsx(t.code,{children:`undefined`}),` геттерами `,c.jsx(t.code,{children:`validation`}),` и `,c.jsx(t.code,{children:`form`}),` без исключений.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Управляемый наблюдатель жизненного цикла (`,c.jsx(t.code,{children:`onMounted`}),` / `,c.jsx(t.code,{children:`stopWatch`}),`)`]}),` — регистрирует наблюдение за `,c.jsx(t.code,{children:`value().itemByFull`}),` при монтировании через `,c.jsx(t.code,{children:`DesignLifecycleAbstract.registerWatch()`}),` с дедупликацией повторных вызовов и автоматической очисткой через `,c.jsx(t.code,{children:`stopWatch()`}),` в `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` при размонтировании, обеспечивая отсутствие утечек памяти и полную SSR-изоморфность.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Точки расширения для наследников`}),` — предоставляет `,c.jsx(t.code,{children:`protected`}),`-методы `,c.jsx(t.code,{children:`isValue()`}),`, `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`getValidation()`}),` и `,c.jsx(t.code,{children:`emitModel()`}),`, позволяя подклассам (например, `,c.jsx(t.code,{children:`InputPhoneEvent`}),`) обогащать полезную нагрузку событий и синхронизировать дополнительные модели.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует менеджер событий поля с ленивыми геттерами зависимостей и внутренним экземпляром `,c.jsx(t.code,{children:`ModelInclude<unknown>`}),`, привязанным к `,c.jsx(t.code,{children:`'value'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Входные свойства поля только для чтения (`,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`readonly`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`detail`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`change: () => FieldChangeInclude`}),` — Геттер трекера состояния изменения поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Геттер менеджера значения поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validation?: () => FieldValidationInclude | undefined`}),` — Необязательный геттер менеджера валидации поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<FieldBasicEmits>`}),` — Функция испускания событий Vue для поля и модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`form?: () => FieldFormInclude | undefined`}),` — Необязательный геттер интеграции с родительской формой.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldEventInclude`}),` — Инициализированный экземпляр менеджера событий поля.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldEventInclude } from '@dxtmisha/constructor'

const eventItem = new FieldEventInclude(
  props,
  () => changeItem,
  () => valueItem,
  () => validationItem,
  emits,
  () => formItem
)
`})}),`
`,c.jsx(t.h3,{id:`проверка-состояния`,children:`Проверка состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isEnabled(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если ни `,c.jsx(t.code,{children:`props.disabled`}),`, ни `,c.jsx(t.code,{children:`props.readonly`}),` не равны `,c.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`обработчики-фокуса-и-ввода`,children:`Обработчики фокуса и ввода`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onFocus(event?: FocusEvent): void`}),` — Испускает `,c.jsx(t.code,{children:`'focus'`}),`, если `,c.jsx(t.code,{children:`props.disabled !== true`}),` (в режиме `,c.jsx(t.code,{children:`readonly`}),` событие отправляется).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBlur(event?: FocusEvent): void`}),` — Помечает поле как изменённое (`,c.jsx(t.code,{children:`change().to()`}),`) при `,c.jsx(t.code,{children:`isEnabled()`}),` и испускает `,c.jsx(t.code,{children:`'blur'`}),`, если `,c.jsx(t.code,{children:`props.disabled !== true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onInput(event: InputEvent | Event, data?: Record<string, unknown>): void`}),` — Когда поле доступно, обновляет валидацию (если поле уже изменялось или переданы пользовательские `,c.jsx(t.code,{children:`data`}),`), обновляет значение через `,c.jsx(t.code,{children:`value().setByEvent(data ?? event)`}),` и вызывает `,c.jsx(t.code,{children:`on(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onChange(event?: InputEvent | Event): void`}),` — Когда поле доступно, обновляет валидацию при наличии `,c.jsx(t.code,{children:`event`}),`, вызывает `,c.jsx(t.code,{children:`change().to()`}),` и `,c.jsx(t.code,{children:`on(event, 'change')`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onSelect(event: Event, data?: Record<string, unknown>): void`}),` — Когда поле доступно, обновляет значение через `,c.jsx(t.code,{children:`value().setByEvent(data ?? event)`}),` и вызывает `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onChecked(event: Event): void`}),` — Когда поле доступно, делегирует обновление `,c.jsx(t.code,{children:`value().setByChecked(event)`}),` и вызывает `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onRadio(event: Event): void`}),` — Когда поле доступно, делегирует обновление `,c.jsx(t.code,{children:`value().setByRadio(event)`}),` и вызывает `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onClear(event?: MouseEvent): void`}),` — Когда поле доступно, очищает значение через `,c.jsx(t.code,{children:`value().clear()`}),` и вызывает `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onValue(value?: unknown): void`}),` — Когда поле доступно, передаёт `,c.jsx(t.code,{children:`value().set(value)`}),` для любого значения, кроме `,c.jsx(t.code,{children:`undefined`}),` (включая `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`null`}),`), и вызывает `,c.jsx(t.code,{children:`onAndChange()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`основная-генерация-событий`,children:`Основная генерация событий`}),`
`,c.jsx(t.h4,{id:`on`,children:c.jsx(t.code,{children:`on`})}),`
`,c.jsxs(t.p,{children:[`Испускает обновления модели (для `,c.jsx(t.code,{children:`'input'`}),`), объединяет данные валидации и значения, генерирует события `,c.jsx(t.code,{children:`<type>`}),` и `,c.jsx(t.code,{children:`<type>Lite`}),`, а при наличии `,c.jsx(t.code,{children:`props.name`}),` вызывает `,c.jsx(t.code,{children:`form().updateData()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: E`}),` — Необязательный объект DOM-события, передаваемый в полное событие и родительскую форму.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string & keyof FieldBasicEmits = 'input'`}),` — Имя испускаемого события (например, `,c.jsx(t.code,{children:`'input'`}),`, `,c.jsx(t.code,{children:`'change'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`FieldEventInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventItem.on(inputEvent, 'input')
`})}),`
`,c.jsx(t.h4,{id:`onandchange`,children:c.jsx(t.code,{children:`onAndChange`})}),`
`,c.jsxs(t.p,{children:[`Когда `,c.jsx(t.code,{children:`isEnabled()`}),` возвращает `,c.jsx(t.code,{children:`true`}),`, последовательно испускает `,c.jsx(t.code,{children:`'input'`}),` (через `,c.jsx(t.code,{children:`on(event)`}),`) и `,c.jsx(t.code,{children:`'change'`}),` (через `,c.jsx(t.code,{children:`onChange(event)`}),`). Игнорируется при `,c.jsx(t.code,{children:`disabled`}),` или `,c.jsx(t.code,{children:`readonly`}),`, равном `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: InputEvent | Event`}),` — Необязательный объект DOM-события, передаваемый в оба вызова.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`FieldEventInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventItem.onAndChange(changeEvent)
`})}),`
`,c.jsx(t.h3,{id:`хуки-жизненного-цикла`,children:`Хуки жизненного цикла`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onMounted(): void`}),` — Останавливает предыдущий наблюдатель и регистрирует наблюдение за `,c.jsx(t.code,{children:`value().itemByFull`}),` через `,c.jsx(t.code,{children:`registerWatch()`}),` для реактивной отправки обновлений модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWatch(): this`}),` — Наследуется от `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`; останавливает и очищает активный наблюдатель `,c.jsx(t.code,{children:`itemByFull`}),` (автоматически вызывается из `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` при размонтировании).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`элемент-constructoritems`,children:`Элемент constructorItems`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Возвращает запись `,c.jsx(t.code,{children:`constructorItems`}),`, создающую `,c.jsx(t.code,{children:`FieldEventInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldbasicemits`,children:`FieldBasicEmits`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update:value: [value: T]`}),` — Испускается для явной двусторонней привязки `,c.jsx(t.code,{children:`:value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update:modelValue: [value: T]`}),` — Испускается для синхронизации Vue `,c.jsx(t.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Испускается при каждом вводе с DOM-событием и данными.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputLite: [value: FieldValidationItem<T>]`}),` — Облегчённое событие ввода, передающее только `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`change: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Испускается при подтверждении изменения значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`changeLite: [value: FieldValidationItem<T>]`}),` — Облегчённое событие подтверждения, передающее только `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus: [event: FocusEvent]`}),` — Испускается при получении фокуса элементом управления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`blur: [event: FocusEvent]`}),` — Испускается при потере фокуса элементом управления.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Текущее полное значение (`,c.jsx(t.code,{children:`value().itemByFull.value`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`valueInput?: Value`}),` — Текущее сырое значение ввода (`,c.jsx(t.code,{children:`value().item.value`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: Record<string, any>`}),` — Дополнительные метаданные из `,c.jsx(t.code,{children:`props.detail`}),` (или расширения подкласса).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string`}),` — Ключ группы валидации (по умолчанию `,c.jsx(t.code,{children:`'check'`}),`, если `,c.jsx(t.code,{children:`FieldValidationInclude`}),` не подключён).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: boolean`}),` — Флаг успешности проверки из `,c.jsx(t.code,{children:`FieldValidationInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validationMessage?: string`}),` — Активное сообщение об ошибке валидации, если есть.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldEventInclude`}),` регистрируется в `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` в компонентах `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Radio`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` (через наследник `,c.jsx(t.code,{children:`InputPhoneEvent`}),`), `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),` и `,c.jsx(t.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldChangeInclude,
  FieldEventInclude,
  FieldFormInclude,
  FieldValidationInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    change: {
      item: FieldChangeInclude,
      parameters: () => [this.props]
    },
    event: {
      item: FieldEventInclude,
      parameters: () => [
        this.props,
        () => this.i('change'),
        () => this.i('value'),
        () => this.i('validation'),
        this.emits,
        () => this.callInstance('form', item => item)
      ]
    },
    form: {
      item: FieldFormInclude,
      canCreate: () => FieldFormInclude.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('value'),
        () => this.i('validation')
      ]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [/* ... */]
    },
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};