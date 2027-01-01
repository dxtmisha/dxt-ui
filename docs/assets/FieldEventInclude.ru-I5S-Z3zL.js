import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldEventInclude - Менеджер событий поля`}),`
`,c.jsx(n.h1,{id:`класс-fieldeventinclude`,children:`Класс FieldEventInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldEventInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` наследует `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` и координирует все события взаимодействия пользователя с компонентами полей. Он проверяет ограничения `,c.jsx(n.code,{children:`disabled`}),`/`,c.jsx(n.code,{children:`readonly`}),`, делегирует обновление значения в `,c.jsx(n.code,{children:`FieldValueInclude`}),`, синхронизирует состояние валидации через `,c.jsx(n.code,{children:`FieldValidationInclude`}),`, генерирует полные и облегчённые (`,c.jsx(n.code,{children:`*Lite`}),`) события вместе с обновлениями `,c.jsx(n.code,{children:`v-model`}),` через `,c.jsx(n.code,{children:`ModelInclude`}),`, а также передаёт обновлённые данные родительской форме `,c.jsx(n.code,{children:`FieldFormInclude`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый конвейер событий и модели`}),` — испускает `,c.jsx(n.code,{children:`update:value`}),` / `,c.jsx(n.code,{children:`update:modelValue`}),`, полные события с DOM-объектом (`,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`change`}),`), облегчённые события (`,c.jsx(n.code,{children:`inputLite`}),`, `,c.jsx(n.code,{children:`changeLite`}),`) и обновления формы (`,c.jsx(n.code,{children:`form.updateData`}),`) из единого диспетчера `,c.jsx(n.code,{children:`on()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Строгие проверки доступности (`,c.jsx(n.code,{children:`isEnabled()`}),`)`]}),` — блокирует обработчики изменения значения (`,c.jsx(n.code,{children:`onInput`}),`, `,c.jsx(n.code,{children:`onChange`}),`, `,c.jsx(n.code,{children:`onSelect`}),`, `,c.jsx(n.code,{children:`onChecked`}),`, `,c.jsx(n.code,{children:`onRadio`}),`, `,c.jsx(n.code,{children:`onClear`}),`, `,c.jsx(n.code,{children:`onValue`}),`), когда `,c.jsx(n.code,{children:`disabled`}),` или `,c.jsx(n.code,{children:`readonly`}),` равно `,c.jsx(n.code,{children:`true`}),`, сохраняя стандартную отправку `,c.jsx(n.code,{children:`focus`}),`/`,c.jsx(n.code,{children:`blur`}),` для полей `,c.jsx(n.code,{children:`readonly`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная интеграция с валидацией и формой`}),` — корректно работает с необязательными или возвращающими `,c.jsx(n.code,{children:`undefined`}),` геттерами `,c.jsx(n.code,{children:`validation`}),` и `,c.jsx(n.code,{children:`form`}),` без исключений.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Управляемый наблюдатель жизненного цикла (`,c.jsx(n.code,{children:`onMounted`}),` / `,c.jsx(n.code,{children:`stopWatch`}),`)`]}),` — регистрирует наблюдение за `,c.jsx(n.code,{children:`value().itemByFull`}),` при монтировании через `,c.jsx(n.code,{children:`DesignLifecycleAbstract.registerWatch()`}),` с дедупликацией повторных вызовов и автоматической очисткой через `,c.jsx(n.code,{children:`stopWatch()`}),` в `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` при размонтировании, обеспечивая отсутствие утечек памяти и полную SSR-изоморфность.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Точки расширения для наследников`}),` — предоставляет `,c.jsx(n.code,{children:`protected`}),`-методы `,c.jsx(n.code,{children:`isValue()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`getValidation()`}),` и `,c.jsx(n.code,{children:`emitModel()`}),`, позволяя подклассам (например, `,c.jsx(n.code,{children:`InputPhoneEvent`}),`) обогащать полезную нагрузку событий и синхронизировать дополнительные модели.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует менеджер событий поля с ленивыми геттерами зависимостей и внутренним экземпляром `,c.jsx(n.code,{children:`ModelInclude<unknown>`}),`, привязанным к `,c.jsx(n.code,{children:`'value'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Входные свойства поля только для чтения (`,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`detail`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`change: () => FieldChangeInclude`}),` — Геттер трекера состояния изменения поля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Геттер менеджера значения поля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validation?: () => FieldValidationInclude | undefined`}),` — Необязательный геттер менеджера валидации поля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<FieldBasicEmits>`}),` — Функция испускания событий Vue для поля и модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`form?: () => FieldFormInclude | undefined`}),` — Необязательный геттер интеграции с родительской формой.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldEventInclude`}),` — Инициализированный экземпляр менеджера событий поля.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldEventInclude } from '@dxtmisha/constructor'

const eventItem = new FieldEventInclude(
  props,
  () => changeItem,
  () => valueItem,
  () => validationItem,
  emits,
  () => formItem
)
`})}),`
`,c.jsx(n.h3,{id:`проверка-состояния`,children:`Проверка состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isEnabled(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если ни `,c.jsx(n.code,{children:`props.disabled`}),`, ни `,c.jsx(n.code,{children:`props.readonly`}),` не равны `,c.jsx(n.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обработчики-фокуса-и-ввода`,children:`Обработчики фокуса и ввода`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onFocus(event?: FocusEvent): void`}),` — Испускает `,c.jsx(n.code,{children:`'focus'`}),`, если `,c.jsx(n.code,{children:`props.disabled !== true`}),` (в режиме `,c.jsx(n.code,{children:`readonly`}),` событие отправляется).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBlur(event?: FocusEvent): void`}),` — Помечает поле как изменённое (`,c.jsx(n.code,{children:`change().to()`}),`) при `,c.jsx(n.code,{children:`isEnabled()`}),` и испускает `,c.jsx(n.code,{children:`'blur'`}),`, если `,c.jsx(n.code,{children:`props.disabled !== true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onInput(event: InputEvent | Event, data?: Record<string, unknown>): void`}),` — Когда поле доступно, обновляет валидацию (если поле уже изменялось или переданы пользовательские `,c.jsx(n.code,{children:`data`}),`), обновляет значение через `,c.jsx(n.code,{children:`value().setByEvent(data ?? event)`}),` и вызывает `,c.jsx(n.code,{children:`on(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onChange(event?: InputEvent | Event): void`}),` — Когда поле доступно, обновляет валидацию при наличии `,c.jsx(n.code,{children:`event`}),`, вызывает `,c.jsx(n.code,{children:`change().to()`}),` и `,c.jsx(n.code,{children:`on(event, 'change')`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onSelect(event: Event, data?: Record<string, unknown>): void`}),` — Когда поле доступно, обновляет значение через `,c.jsx(n.code,{children:`value().setByEvent(data ?? event)`}),` и вызывает `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onChecked(event: Event): void`}),` — Когда поле доступно, делегирует обновление `,c.jsx(n.code,{children:`value().setByChecked(event)`}),` и вызывает `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onRadio(event: Event): void`}),` — Когда поле доступно, делегирует обновление `,c.jsx(n.code,{children:`value().setByRadio(event)`}),` и вызывает `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onClear(event?: MouseEvent): void`}),` — Когда поле доступно, очищает значение через `,c.jsx(n.code,{children:`value().clear()`}),` и вызывает `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onValue(value?: unknown): void`}),` — Когда поле доступно, передаёт `,c.jsx(n.code,{children:`value().set(value)`}),` для любого значения, кроме `,c.jsx(n.code,{children:`undefined`}),` (включая `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`null`}),`), и вызывает `,c.jsx(n.code,{children:`onAndChange()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`основная-генерация-событий`,children:`Основная генерация событий`}),`
`,c.jsx(n.h4,{id:`on`,children:c.jsx(n.code,{children:`on`})}),`
`,c.jsxs(n.p,{children:[`Испускает обновления модели (для `,c.jsx(n.code,{children:`'input'`}),`), объединяет данные валидации и значения, генерирует события `,c.jsx(n.code,{children:`<type>`}),` и `,c.jsx(n.code,{children:`<type>Lite`}),`, а при наличии `,c.jsx(n.code,{children:`props.name`}),` вызывает `,c.jsx(n.code,{children:`form().updateData()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: E`}),` — Необязательный объект DOM-события, передаваемый в полное событие и родительскую форму.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string & keyof FieldBasicEmits = 'input'`}),` — Имя испускаемого события (например, `,c.jsx(n.code,{children:`'input'`}),`, `,c.jsx(n.code,{children:`'change'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`FieldEventInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventItem.on(inputEvent, 'input')
`})}),`
`,c.jsx(n.h4,{id:`onandchange`,children:c.jsx(n.code,{children:`onAndChange`})}),`
`,c.jsxs(n.p,{children:[`Когда `,c.jsx(n.code,{children:`isEnabled()`}),` возвращает `,c.jsx(n.code,{children:`true`}),`, последовательно испускает `,c.jsx(n.code,{children:`'input'`}),` (через `,c.jsx(n.code,{children:`on(event)`}),`) и `,c.jsx(n.code,{children:`'change'`}),` (через `,c.jsx(n.code,{children:`onChange(event)`}),`). Игнорируется при `,c.jsx(n.code,{children:`disabled`}),` или `,c.jsx(n.code,{children:`readonly`}),`, равном `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: InputEvent | Event`}),` — Необязательный объект DOM-события, передаваемый в оба вызова.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`FieldEventInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventItem.onAndChange(changeEvent)
`})}),`
`,c.jsx(n.h3,{id:`хуки-жизненного-цикла`,children:`Хуки жизненного цикла`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onMounted(): void`}),` — Останавливает предыдущий наблюдатель и регистрирует наблюдение за `,c.jsx(n.code,{children:`value().itemByFull`}),` через `,c.jsx(n.code,{children:`registerWatch()`}),` для реактивной отправки обновлений модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWatch(): this`}),` — Наследуется от `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`; останавливает и очищает активный наблюдатель `,c.jsx(n.code,{children:`itemByFull`}),` (автоматически вызывается из `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` при размонтировании).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`элемент-constructoritems`,children:`Элемент constructorItems`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Возвращает запись `,c.jsx(n.code,{children:`constructorItems`}),`, создающую `,c.jsx(n.code,{children:`FieldEventInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldbasicemits`,children:`FieldBasicEmits`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update:value: [value: T]`}),` — Испускается для явной двусторонней привязки `,c.jsx(n.code,{children:`:value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update:modelValue: [value: T]`}),` — Испускается для синхронизации Vue `,c.jsx(n.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Испускается при каждом вводе с DOM-событием и данными.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputLite: [value: FieldValidationItem<T>]`}),` — Облегчённое событие ввода, передающее только `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`change: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Испускается при подтверждении изменения значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`changeLite: [value: FieldValidationItem<T>]`}),` — Облегчённое событие подтверждения, передающее только `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus: [event: FocusEvent]`}),` — Испускается при получении фокуса элементом управления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`blur: [event: FocusEvent]`}),` — Испускается при потере фокуса элементом управления.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Текущее полное значение (`,c.jsx(n.code,{children:`value().itemByFull.value`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`valueInput?: Value`}),` — Текущее сырое значение ввода (`,c.jsx(n.code,{children:`value().item.value`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: Record<string, any>`}),` — Дополнительные метаданные из `,c.jsx(n.code,{children:`props.detail`}),` (или расширения подкласса).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string`}),` — Ключ группы валидации (по умолчанию `,c.jsx(n.code,{children:`'check'`}),`, если `,c.jsx(n.code,{children:`FieldValidationInclude`}),` не подключён).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: boolean`}),` — Флаг успешности проверки из `,c.jsx(n.code,{children:`FieldValidationInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validationMessage?: string`}),` — Активное сообщение об ошибке валидации, если есть.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldEventInclude`}),` регистрируется в `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` в компонентах `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Radio`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` (через наследник `,c.jsx(n.code,{children:`InputPhoneEvent`}),`), `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),` и `,c.jsx(n.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};