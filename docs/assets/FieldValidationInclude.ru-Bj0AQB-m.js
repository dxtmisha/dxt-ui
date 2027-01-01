import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldValidationInclude - Координатор валидации поля`}),`
`,c.jsx(t.h1,{id:`класс-fieldvalidationinclude`,children:`Класс FieldValidationInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldValidationInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` управляет реактивным состоянием валидации компонентов полей. Он объединяет явное свойство `,c.jsx(t.code,{children:`props.validationMessage`}),`, ручные и нативные обновления через `,c.jsx(t.code,{children:`set()`}),` (включая живую проверку `,c.jsx(t.code,{children:`minlength`}),`), нативную HTML5-валидацию одиночных и множественных значений через `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),`, проверку совпадения через `,c.jsx(t.code,{children:`FieldMatchInclude`}),` и локализацию сообщений через `,c.jsx(t.code,{children:`FieldCodeInclude`}),`, откладывая DOM-проверки до монтирования на клиенте для безопасной гидратации SSR.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Приоритетный конвейер валидации (`,c.jsx(t.code,{children:`item`}),`)`]}),` — последовательно проверяет `,c.jsx(t.code,{children:`props.validationMessage`}),` / закэшированные ошибки `,c.jsx(t.code,{children:`set()`}),`, затем нативные проверки элементов (`,c.jsx(t.code,{children:`checkItem()`}),`, включая проверку пустого массива `,c.jsx(t.code,{children:`[]`}),` для обязательных `,c.jsx(t.code,{children:`multiple`}),`-полей), затем `,c.jsx(t.code,{children:`match?.()?.check()`}),`, возвращая валидное состояние по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Скрытие ошибок до изменения (`,c.jsx(t.code,{children:`message`}),`)`]}),` — подавляет текст ошибки до тех пор, пока `,c.jsx(t.code,{children:`change?.()?.is()`}),` не станет `,c.jsx(t.code,{children:`true`}),` (если не задан явный `,c.jsx(t.code,{children:`props.validationMessage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Неблокирующая проверка `,c.jsx(t.code,{children:`minLength`}),` (`,c.jsx(t.code,{children:`set()`}),`)`]}),` — кэширует только проваленные нативные проверки `,c.jsx(t.code,{children:`minlength`}),`, чтобы успешное прохождение длины не перекрывало `,c.jsx(t.code,{children:`FieldMatchInclude`}),` и последующие реактивные обновления.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Безопасность гидратации SSR (`,c.jsx(t.code,{children:`isMounted`}),`)`]}),` — откладывает создание скрытого `,c.jsx(t.code,{children:`<input>`}),` и DOM-проверку совпадений до `,c.jsx(t.code,{children:`isMounted.value === true`}),` (или `,c.jsx(t.code,{children:`isDomRuntime()`}),`, если флаг не передан).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расширяемая архитектура`}),` — предоставляет `,c.jsx(t.code,{children:`protected`}),`-методы (`,c.jsx(t.code,{children:`isClient`}),`, `,c.jsx(t.code,{children:`getValidationItemNone`}),`, `,c.jsx(t.code,{children:`checkByInput`}),`, `,c.jsx(t.code,{children:`checkGlobal`}),`, `,c.jsx(t.code,{children:`checkItem`}),`), используемые специализированными подклассами, такими как `,c.jsx(t.code,{children:`InputPhoneValidation`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует координатор валидации входными свойствами только для чтения и ленивыми геттерами зависимостей.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Входные свойства поля только для чтения (используется `,c.jsx(t.code,{children:`validationMessage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attributes: () => FieldAttributesInclude`}),` — Ленивый геттер, возвращающий `,c.jsx(t.code,{children:`listForCheck`}),` с атрибутами валидации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Ленивый геттер текущего значения и `,c.jsx(t.code,{children:`getToArray()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`change?: () => FieldChangeInclude | undefined`}),` — Необязательный ленивый геттер трекера изменения поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Необязательный ленивый геттер пользовательских сообщений по `,c.jsx(t.code,{children:`ValidityState`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`match?: () => FieldMatchInclude | undefined`}),` — Необязательный ленивый геттер проверки совпадения значений полей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMounted?: Ref<boolean>`}),` — Необязательный реактивный флаг монтирования для предотвращения расхождений SSR.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldValidationInclude`}),` — Инициализированный экземпляр координатора валидации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FieldValidationInclude } from '@dxtmisha/constructor'

const validation = new FieldValidationInclude(
  props,
  () => attributesItem,
  () => valueItem,
  () => changeItem,
  () => codeItem,
  () => matchItem,
  ref(true)
)
`})}),`
`,c.jsx(t.h3,{id:`реактивное-состояние-и-геттеры`,children:`Реактивное состояние и геттеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: ComputedRef<FieldValidationItem>`}),` — Вычисляемый активный результат валидации с учётом глобальных, нативных и `,c.jsx(t.code,{children:`match`}),`-проверок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get message(): string`}),` — Возвращает `,c.jsx(t.code,{children:`props.validationMessage`}),` либо активный `,c.jsx(t.code,{children:`validityMessage`}),` / `,c.jsx(t.code,{children:`validationMessage`}),` при `,c.jsx(t.code,{children:`change?.()?.is() === true`}),`, иначе `,c.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`методы-валидации-и-экспонирование`,children:`Методы валидации и экспонирование`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`!item.value.status`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(validation: Event | Record<string, unknown> | FieldValidationItem): this`}),` — Устанавливает ручной `,c.jsx(t.code,{children:`FieldValidationItem`}),`, проверяет нативный `,c.jsx(t.code,{children:`HTMLInputElement`}),`/`,c.jsx(t.code,{children:`HTMLTextAreaElement`}),` с `,c.jsx(t.code,{children:`minLength`}),` (кэшируя только ошибки) или сбрасывает кэш.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`checkValidity(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`!isError()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expose(): Pick<FieldBasicExpose, 'checkValidity' | 'getValidationMessage' | 'isChanged'>`}),` — Возвращает стандартные методы валидации для `,c.jsx(t.code,{children:`defineExpose`}),` компонента и `,c.jsx(t.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`элемент-constructoritems`,children:`Элемент constructorItems`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Возвращает запись `,c.jsx(t.code,{children:`constructorItems`}),`, создающую `,c.jsx(t.code,{children:`FieldValidationInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string`}),` — Ключ группы валидации (по умолчанию `,c.jsx(t.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если значение валидно, `,c.jsx(t.code,{children:`false`}),` при ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validationMessage?: string`}),` — Нативное или пользовательское сообщение об ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validityMessage?: string`}),` — Локализованное сообщение об ошибке от `,c.jsx(t.code,{children:`FieldCodeInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validity?: ValidityState`}),` — Снимок нативного `,c.jsx(t.code,{children:`ValidityState`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Проверяемое значение.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldValidationInclude`}),` регистрируется в `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` в компонентах `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` (через `,c.jsx(t.code,{children:`InputPhoneValidation`}),`), `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),` и `,c.jsx(t.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldChangeInclude,
  FieldCodeInclude,
  FieldMatchInclude,
  FieldValidationInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change'),
        () => this.i('code'),
        () => this.i('match'),
        this.isMounted
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};