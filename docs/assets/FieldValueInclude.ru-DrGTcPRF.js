import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldValueInclude - Менеджер значения поля`}),`
`,c.jsx(n.h1,{id:`класс-fieldvalueinclude`,children:`Класс FieldValueInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldValueInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` наследует `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` и управляет реактивным состоянием значения для всех компонентов полей ввода. Он координирует синхронизацию `,c.jsx(n.code,{children:`props.value`}),` и `,c.jsx(n.code,{children:`props.modelValue`}),`, отслеживает полноту значения (`,c.jsx(n.code,{children:`isFull`}),`) и временное состояние редактирования (`,c.jsx(n.code,{children:`hasEdit`}),`), поддерживает одиночный и множественный выбор через `,c.jsx(n.code,{children:`setValues`}),`, проецирует `,c.jsx(n.code,{children:`valueVariant`}),` для checkbox/radio и корректно останавливает наблюдатель пропсов при размонтировании.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивное состояние значения и полноты`}),` — хранит `,c.jsx(n.code,{children:`item`}),` (`,c.jsx(n.code,{children:`Ref<Value | undefined>`}),`), `,c.jsx(n.code,{children:`isFull`}),` (`,c.jsx(n.code,{children:`Ref<boolean>`}),`) и вычисляемый `,c.jsx(n.code,{children:`itemByFull`}),` (с поддержкой `,c.jsx(n.code,{children:`isValueVariant`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Точное сравнение и переключение в `,c.jsx(n.code,{children:`multiple`})]}),` — сохраняет начальные/конечные пробелы, различает `,c.jsx(n.code,{children:`0`}),`/`,c.jsx(n.code,{children:`false`}),` и `,c.jsx(n.code,{children:`1`}),`/`,c.jsx(n.code,{children:`true`}),` и позволяет снять выбор с последнего оставшегося элемента в режиме `,c.jsx(n.code,{children:`multiple`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Полная синхронизация внешних пропсов (`,c.jsx(n.code,{children:`onMounted`}),` / `,c.jsx(n.code,{children:`stopWatch`}),`)`]}),` — синхронизирует внешние обновления `,c.jsx(n.code,{children:`props.value`}),` и `,c.jsx(n.code,{children:`props.modelValue`}),` (включая сброс в `,c.jsx(n.code,{children:`''`}),` и `,c.jsx(n.code,{children:`undefined`}),`), дедуплицирует повторные `,c.jsx(n.code,{children:`onMounted()`}),` через `,c.jsx(n.code,{children:`registerWatch()`}),` и автоматически очищается вызовом `,c.jsx(n.code,{children:`stopWatch()`}),` из `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` при размонтировании.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Преобразования типов и управление нулём (`,c.jsx(n.code,{children:`isZeroTrue`}),`)`]}),` — предоставляет геттеры `,c.jsx(n.code,{children:`number`}),`, `,c.jsx(n.code,{children:`string`}),`, `,c.jsx(n.code,{children:`boolean`}),`, `,c.jsx(n.code,{children:`length`}),`, `,c.jsx(n.code,{children:`is()`}),`, `,c.jsx(n.code,{children:`isValue()`}),` и `,c.jsx(n.code,{children:`getToArray()`}),` с настраиваемой трактовкой `,c.jsx(n.code,{children:`0`}),` и `,c.jsx(n.code,{children:`'0'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Стандартный интерфейс экспонирования (`,c.jsx(n.code,{children:`expose()`}),`)`]}),` — возвращает `,c.jsx(n.code,{children:`{ value, getValue, setValue, clear }`}),` для `,c.jsx(n.code,{children:`defineExpose`}),` компонента и `,c.jsx(n.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует реактивный менеджер значения из `,c.jsx(n.code,{children:`props.value`}),`, `,c.jsx(n.code,{children:`props.modelValue`}),` или `,c.jsx(n.code,{children:`original`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldValueProps<Value> & { valueVariant?: NumberOrStringOrBoolean }>`}),` — Входные свойства значения поля только для чтения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: () => FieldElementInclude | undefined`}),` — Необязательный ленивый геттер для синхронизации `,c.jsx(n.code,{children:`setValue()`}),` / `,c.jsx(n.code,{children:`clear()`}),` в обёрнутых компонентах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`original?: RefOrNormal<Value>`}),` — Резервное значение по умолчанию, когда `,c.jsx(n.code,{children:`value`}),` и `,c.jsx(n.code,{children:`modelValue`}),` равны `,c.jsx(n.code,{children:`undefined`}),`, а также после `,c.jsx(n.code,{children:`clear()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMultiple: RefOrNormalOrFunction<boolean | undefined> = true`}),` — Включает переключение массивов `,c.jsx(n.code,{children:`props.multiple`}),` в `,c.jsx(n.code,{children:`setValues()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValueVariant: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Проецирует истинное булево значение в `,c.jsx(n.code,{children:`props.valueVariant`}),` в `,c.jsx(n.code,{children:`itemByFull`}),` и делегирует `,c.jsx(n.code,{children:`expose().setValue()`}),` в `,c.jsx(n.code,{children:`setValueByRadio()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isZeroTrue: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Позволяет считать числовой `,c.jsx(n.code,{children:`0`}),` и строку `,c.jsx(n.code,{children:`'0'`}),` заполненными значениями в `,c.jsx(n.code,{children:`boolean`}),`, `,c.jsx(n.code,{children:`is()`}),` и `,c.jsx(n.code,{children:`isValue()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldValueInclude<Value>`}),` — Инициализированный экземпляр менеджера значения поля.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldValueInclude } from '@dxtmisha/constructor'

const valueItem = new FieldValueInclude<string>(
  props,
  () => elementItem,
  undefined,
  true,
  false,
  true
)
`})}),`
`,c.jsx(n.h3,{id:`реактивные-свойства-и-геттеры`,children:`Реактивные свойства и геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: Ref<Value | undefined>`}),` — Текущее сырое реактивное значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly isFull: Ref<boolean>`}),` — Признак полноты введённого значения (используется масками и телефонными полями).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly itemByFull: ComputedRef<Value | undefined>`}),` — Текущее значение (или `,c.jsx(n.code,{children:`props.valueVariant`}),` при активном `,c.jsx(n.code,{children:`isValueVariant`}),`), если `,c.jsx(n.code,{children:`isFull`}),` равно `,c.jsx(n.code,{children:`true`}),`, иначе `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get boolean(): boolean`}),` — Флаг заполненности с учётом `,c.jsx(n.code,{children:`isZeroTrue`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get length(): number`}),` — Длина строки/массива/коллекции через `,c.jsx(n.code,{children:`getLength(item.value)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get number(): number`}),` — Числовое представление текущего значения или `,c.jsx(n.code,{children:`0`}),`, если поле пустое.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get string(): string`}),` — Строковое представление через `,c.jsx(n.code,{children:`anyToString(item.value)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`состояние-и-доступ-к-значению`,children:`Состояние и доступ к значению`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если активны `,c.jsx(n.code,{children:`hasEdit`}),`, `,c.jsx(n.code,{children:`boolean`}),` или `,c.jsx(n.code,{children:`props.placeholder`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValue(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если активны `,c.jsx(n.code,{children:`hasEdit`}),` или `,c.jsx(n.code,{children:`boolean`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Value | undefined`}),` — Возвращает `,c.jsx(n.code,{children:`item.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getToArray(): Value[]`}),` — Возвращает `,c.jsx(n.code,{children:`item.value`}),` в виде массива через `,c.jsx(n.code,{children:`toArray()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`изменение-значения-и-действия`,children:`Изменение значения и действия`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value: unknown): this`}),` — Обновляет `,c.jsx(n.code,{children:`item.value`}),` через `,c.jsx(n.code,{children:`setValues()`}),` (с учётом `,c.jsx(n.code,{children:`multiple`}),` и `,c.jsx(n.code,{children:`maxlength`}),`) и пробрасывает `,c.jsx(n.code,{children:`setValue()`}),` во вложенный элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByChecked(event: Event): this`}),` — Устанавливает `,c.jsx(n.code,{children:`input.checked`}),` из `,c.jsx(n.code,{children:`event.target`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByEvent(eventValue: unknown): this`}),` — Применяет значение, `,c.jsx(n.code,{children:`hasEdit`}),` и `,c.jsx(n.code,{children:`isFull`}),` из объекта события, объекта данных или примитива.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByRadio(event: Event): this`}),` — Устанавливает `,c.jsx(n.code,{children:`input.value`}),` при выборе или `,c.jsx(n.code,{children:`''`}),` при снятии выбора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByTarget(target?: FieldElementDom | HTMLSelectElement | null): this`}),` — Устанавливает `,c.jsx(n.code,{children:`target.checked`}),` для checkbox или `,c.jsx(n.code,{children:`target.value`}),` для остальных элементов input, textarea и select.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setFull(isFull: boolean): void`}),` — Обновляет `,c.jsx(n.code,{children:`isFull.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHasEdit(hasEdit: boolean): void`}),` — Обновляет `,c.jsx(n.code,{children:`hasEdit.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setToOriginal(): this`}),` — Сбрасывает `,c.jsx(n.code,{children:`item.value`}),` к `,c.jsx(n.code,{children:`getOriginal()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueByRadio(value: unknown): this`}),` — Устанавливает булево `,c.jsx(n.code,{children:`value === props.valueVariant`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Сбрасывает `,c.jsx(n.code,{children:`item.value`}),` к `,c.jsx(n.code,{children:`unref(original)`}),`, вызывает `,c.jsx(n.code,{children:`element?.()?.clear()`}),` и восстанавливает `,c.jsx(n.code,{children:`hasEdit = false`}),` и `,c.jsx(n.code,{children:`isFull = true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expose(): Pick<FieldBasicExpose<Value | undefined>, 'value' | 'getValue' | 'setValue' | 'clear'>`}),` — Возвращает стандартный интерфейс экспонирования значения поля.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`хуки-жизненного-цикла`,children:`Хуки жизненного цикла`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onMounted(): void`}),` — Дедуплицирует и запускает наблюдение за `,c.jsx(n.code,{children:`props.value`}),` и `,c.jsx(n.code,{children:`props.modelValue`}),` через `,c.jsx(n.code,{children:`registerWatch()`}),` для синхронизации внешних обновлений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWatch(): this`}),` — Наследуется от `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`; останавливает и очищает активный наблюдатель пропсов (автоматически вызывается из `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` при размонтировании).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldvalueprops`,children:`FieldValueProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Value`}),` — Контролируемое значение без `,c.jsx(n.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelValue?: Value`}),` — Значение привязки `,c.jsx(n.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`placeholder?: string`}),` — Текст подсказки, влияющий на `,c.jsx(n.code,{children:`is()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: boolean`}),` — Включает переключение элементов массива при активном `,c.jsx(n.code,{children:`isMultiple`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxlength?: NumberOrString`}),` — Максимальное количество выбранных элементов в режиме `,c.jsx(n.code,{children:`multiple`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldValueInclude`}),` регистрируется в `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` во всех компонентах полей (`,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Radio`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` через `,c.jsx(n.code,{children:`InputPhoneValue`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),` и `,c.jsx(n.code,{children:`SliderField`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, type NumberOrString } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};