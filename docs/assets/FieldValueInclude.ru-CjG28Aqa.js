import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldValueInclude - Менеджер значения поля`}),`
`,c.jsx(t.h1,{id:`класс-fieldvalueinclude`,children:`Класс FieldValueInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldValueInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` наследует `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` и управляет реактивным состоянием значения для всех компонентов полей ввода. Он координирует синхронизацию `,c.jsx(t.code,{children:`props.value`}),` и `,c.jsx(t.code,{children:`props.modelValue`}),`, отслеживает полноту значения (`,c.jsx(t.code,{children:`isFull`}),`) и временное состояние редактирования (`,c.jsx(t.code,{children:`hasEdit`}),`), поддерживает одиночный и множественный выбор через `,c.jsx(t.code,{children:`setValues`}),`, проецирует `,c.jsx(t.code,{children:`valueVariant`}),` для checkbox/radio и корректно останавливает наблюдатель пропсов при размонтировании.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивное состояние значения и полноты`}),` — хранит `,c.jsx(t.code,{children:`item`}),` (`,c.jsx(t.code,{children:`Ref<Value | undefined>`}),`), `,c.jsx(t.code,{children:`isFull`}),` (`,c.jsx(t.code,{children:`Ref<boolean>`}),`) и вычисляемый `,c.jsx(t.code,{children:`itemByFull`}),` (с поддержкой `,c.jsx(t.code,{children:`isValueVariant`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Точное сравнение и переключение в `,c.jsx(t.code,{children:`multiple`})]}),` — сохраняет начальные/конечные пробелы, различает `,c.jsx(t.code,{children:`0`}),`/`,c.jsx(t.code,{children:`false`}),` и `,c.jsx(t.code,{children:`1`}),`/`,c.jsx(t.code,{children:`true`}),` и позволяет снять выбор с последнего оставшегося элемента в режиме `,c.jsx(t.code,{children:`multiple`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Полная синхронизация внешних пропсов (`,c.jsx(t.code,{children:`onMounted`}),` / `,c.jsx(t.code,{children:`stopWatch`}),`)`]}),` — синхронизирует внешние обновления `,c.jsx(t.code,{children:`props.value`}),` и `,c.jsx(t.code,{children:`props.modelValue`}),` (включая сброс в `,c.jsx(t.code,{children:`''`}),` и `,c.jsx(t.code,{children:`undefined`}),`), дедуплицирует повторные `,c.jsx(t.code,{children:`onMounted()`}),` через `,c.jsx(t.code,{children:`registerWatch()`}),` и автоматически очищается вызовом `,c.jsx(t.code,{children:`stopWatch()`}),` из `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` при размонтировании.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Преобразования типов и управление нулём (`,c.jsx(t.code,{children:`isZeroTrue`}),`)`]}),` — предоставляет геттеры `,c.jsx(t.code,{children:`number`}),`, `,c.jsx(t.code,{children:`string`}),`, `,c.jsx(t.code,{children:`boolean`}),`, `,c.jsx(t.code,{children:`length`}),`, `,c.jsx(t.code,{children:`is()`}),`, `,c.jsx(t.code,{children:`isValue()`}),` и `,c.jsx(t.code,{children:`getToArray()`}),` с настраиваемой трактовкой `,c.jsx(t.code,{children:`0`}),` и `,c.jsx(t.code,{children:`'0'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Стандартный интерфейс экспонирования (`,c.jsx(t.code,{children:`expose()`}),`)`]}),` — возвращает `,c.jsx(t.code,{children:`{ value, getValue, setValue, clear }`}),` для `,c.jsx(t.code,{children:`defineExpose`}),` компонента и `,c.jsx(t.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует реактивный менеджер значения из `,c.jsx(t.code,{children:`props.value`}),`, `,c.jsx(t.code,{children:`props.modelValue`}),` или `,c.jsx(t.code,{children:`original`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldValueProps<Value> & { valueVariant?: NumberOrStringOrBoolean }>`}),` — Входные свойства значения поля только для чтения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: () => FieldElementInclude | undefined`}),` — Необязательный ленивый геттер для синхронизации `,c.jsx(t.code,{children:`setValue()`}),` / `,c.jsx(t.code,{children:`clear()`}),` в обёрнутых компонентах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`original?: RefOrNormal<Value>`}),` — Резервное значение по умолчанию, когда `,c.jsx(t.code,{children:`value`}),` и `,c.jsx(t.code,{children:`modelValue`}),` равны `,c.jsx(t.code,{children:`undefined`}),`, а также после `,c.jsx(t.code,{children:`clear()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMultiple: RefOrNormalOrFunction<boolean | undefined> = true`}),` — Включает переключение массивов `,c.jsx(t.code,{children:`props.multiple`}),` в `,c.jsx(t.code,{children:`setValues()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValueVariant: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Проецирует истинное булево значение в `,c.jsx(t.code,{children:`props.valueVariant`}),` в `,c.jsx(t.code,{children:`itemByFull`}),` и делегирует `,c.jsx(t.code,{children:`expose().setValue()`}),` в `,c.jsx(t.code,{children:`setValueByRadio()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isZeroTrue: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Позволяет считать числовой `,c.jsx(t.code,{children:`0`}),` и строку `,c.jsx(t.code,{children:`'0'`}),` заполненными значениями в `,c.jsx(t.code,{children:`boolean`}),`, `,c.jsx(t.code,{children:`is()`}),` и `,c.jsx(t.code,{children:`isValue()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldValueInclude<Value>`}),` — Инициализированный экземпляр менеджера значения поля.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldValueInclude } from '@dxtmisha/constructor'

const valueItem = new FieldValueInclude<string>(
  props,
  () => elementItem,
  undefined,
  true,
  false,
  true
)
`})}),`
`,c.jsx(t.h3,{id:`реактивные-свойства-и-геттеры`,children:`Реактивные свойства и геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: Ref<Value | undefined>`}),` — Текущее сырое реактивное значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly isFull: Ref<boolean>`}),` — Признак полноты введённого значения (используется масками и телефонными полями).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly itemByFull: ComputedRef<Value | undefined>`}),` — Текущее значение (или `,c.jsx(t.code,{children:`props.valueVariant`}),` при активном `,c.jsx(t.code,{children:`isValueVariant`}),`), если `,c.jsx(t.code,{children:`isFull`}),` равно `,c.jsx(t.code,{children:`true`}),`, иначе `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get boolean(): boolean`}),` — Флаг заполненности с учётом `,c.jsx(t.code,{children:`isZeroTrue`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get length(): number`}),` — Длина строки/массива/коллекции через `,c.jsx(t.code,{children:`getLength(item.value)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get number(): number`}),` — Числовое представление текущего значения или `,c.jsx(t.code,{children:`0`}),`, если поле пустое.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get string(): string`}),` — Строковое представление через `,c.jsx(t.code,{children:`anyToString(item.value)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`состояние-и-доступ-к-значению`,children:`Состояние и доступ к значению`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если активны `,c.jsx(t.code,{children:`hasEdit`}),`, `,c.jsx(t.code,{children:`boolean`}),` или `,c.jsx(t.code,{children:`props.placeholder`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValue(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если активны `,c.jsx(t.code,{children:`hasEdit`}),` или `,c.jsx(t.code,{children:`boolean`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Value | undefined`}),` — Возвращает `,c.jsx(t.code,{children:`item.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getToArray(): Value[]`}),` — Возвращает `,c.jsx(t.code,{children:`item.value`}),` в виде массива через `,c.jsx(t.code,{children:`toArray()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`изменение-значения-и-действия`,children:`Изменение значения и действия`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value: unknown): this`}),` — Обновляет `,c.jsx(t.code,{children:`item.value`}),` через `,c.jsx(t.code,{children:`setValues()`}),` (с учётом `,c.jsx(t.code,{children:`multiple`}),` и `,c.jsx(t.code,{children:`maxlength`}),`) и пробрасывает `,c.jsx(t.code,{children:`setValue()`}),` во вложенный элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByChecked(event: Event): this`}),` — Устанавливает `,c.jsx(t.code,{children:`input.checked`}),` из `,c.jsx(t.code,{children:`event.target`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByEvent(eventValue: unknown): this`}),` — Применяет значение, `,c.jsx(t.code,{children:`hasEdit`}),` и `,c.jsx(t.code,{children:`isFull`}),` из объекта события, объекта данных или примитива.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByRadio(event: Event): this`}),` — Устанавливает `,c.jsx(t.code,{children:`input.value`}),` при выборе или `,c.jsx(t.code,{children:`''`}),` при снятии выбора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByTarget(target?: FieldElementDom | HTMLSelectElement | null): this`}),` — Устанавливает `,c.jsx(t.code,{children:`target.checked`}),` для checkbox или `,c.jsx(t.code,{children:`target.value`}),` для остальных элементов input, textarea и select.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setFull(isFull: boolean): void`}),` — Обновляет `,c.jsx(t.code,{children:`isFull.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHasEdit(hasEdit: boolean): void`}),` — Обновляет `,c.jsx(t.code,{children:`hasEdit.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setToOriginal(): this`}),` — Сбрасывает `,c.jsx(t.code,{children:`item.value`}),` к `,c.jsx(t.code,{children:`getOriginal()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueByRadio(value: unknown): this`}),` — Устанавливает булево `,c.jsx(t.code,{children:`value === props.valueVariant`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Сбрасывает `,c.jsx(t.code,{children:`item.value`}),` к `,c.jsx(t.code,{children:`unref(original)`}),`, вызывает `,c.jsx(t.code,{children:`element?.()?.clear()`}),` и восстанавливает `,c.jsx(t.code,{children:`hasEdit = false`}),` и `,c.jsx(t.code,{children:`isFull = true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expose(): Pick<FieldBasicExpose<Value | undefined>, 'value' | 'getValue' | 'setValue' | 'clear'>`}),` — Возвращает стандартный интерфейс экспонирования значения поля.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`хуки-жизненного-цикла`,children:`Хуки жизненного цикла`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onMounted(): void`}),` — Дедуплицирует и запускает наблюдение за `,c.jsx(t.code,{children:`props.value`}),` и `,c.jsx(t.code,{children:`props.modelValue`}),` через `,c.jsx(t.code,{children:`registerWatch()`}),` для синхронизации внешних обновлений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWatch(): this`}),` — Наследуется от `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`; останавливает и очищает активный наблюдатель пропсов (автоматически вызывается из `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` при размонтировании).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldvalueprops`,children:`FieldValueProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Value`}),` — Контролируемое значение без `,c.jsx(t.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelValue?: Value`}),` — Значение привязки `,c.jsx(t.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`placeholder?: string`}),` — Текст подсказки, влияющий на `,c.jsx(t.code,{children:`is()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: boolean`}),` — Включает переключение элементов массива при активном `,c.jsx(t.code,{children:`isMultiple`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxlength?: NumberOrString`}),` — Максимальное количество выбранных элементов в режиме `,c.jsx(t.code,{children:`multiple`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldValueInclude`}),` регистрируется в `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` во всех компонентах полей (`,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Radio`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` через `,c.jsx(t.code,{children:`InputPhoneValue`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),` и `,c.jsx(t.code,{children:`SliderField`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, type NumberOrString } from '@dxtmisha/functional'
import { FieldElementInclude, FieldValueInclude } from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [this.props, this.element]
    },
    value: {
      item: FieldValueInclude<NumberOrString>,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        undefined,
        true,
        false,
        true
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};