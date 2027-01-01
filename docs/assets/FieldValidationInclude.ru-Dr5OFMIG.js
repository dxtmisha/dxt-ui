import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldValidationInclude - Координатор валидации поля`}),`
`,c.jsx(n.h1,{id:`класс-fieldvalidationinclude`,children:`Класс FieldValidationInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldValidationInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` управляет реактивным состоянием валидации компонентов полей. Он объединяет явное свойство `,c.jsx(n.code,{children:`props.validationMessage`}),`, ручные и нативные обновления через `,c.jsx(n.code,{children:`set()`}),` (включая живую проверку `,c.jsx(n.code,{children:`minlength`}),`), нативную HTML5-валидацию одиночных и множественных значений через `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),`, проверку совпадения через `,c.jsx(n.code,{children:`FieldMatchInclude`}),` и локализацию сообщений через `,c.jsx(n.code,{children:`FieldCodeInclude`}),`, откладывая DOM-проверки до монтирования на клиенте для безопасной гидратации SSR.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Приоритетный конвейер валидации (`,c.jsx(n.code,{children:`item`}),`)`]}),` — последовательно проверяет `,c.jsx(n.code,{children:`props.validationMessage`}),` / закэшированные ошибки `,c.jsx(n.code,{children:`set()`}),`, затем нативные проверки элементов (`,c.jsx(n.code,{children:`checkItem()`}),`, включая проверку пустого массива `,c.jsx(n.code,{children:`[]`}),` для обязательных `,c.jsx(n.code,{children:`multiple`}),`-полей), затем `,c.jsx(n.code,{children:`match?.()?.check()`}),`, возвращая валидное состояние по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Скрытие ошибок до изменения (`,c.jsx(n.code,{children:`message`}),`)`]}),` — подавляет текст ошибки до тех пор, пока `,c.jsx(n.code,{children:`change?.()?.is()`}),` не станет `,c.jsx(n.code,{children:`true`}),` (если не задан явный `,c.jsx(n.code,{children:`props.validationMessage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Неблокирующая проверка `,c.jsx(n.code,{children:`minLength`}),` (`,c.jsx(n.code,{children:`set()`}),`)`]}),` — кэширует только проваленные нативные проверки `,c.jsx(n.code,{children:`minlength`}),`, чтобы успешное прохождение длины не перекрывало `,c.jsx(n.code,{children:`FieldMatchInclude`}),` и последующие реактивные обновления.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Безопасность гидратации SSR (`,c.jsx(n.code,{children:`isMounted`}),`)`]}),` — откладывает создание скрытого `,c.jsx(n.code,{children:`<input>`}),` и DOM-проверку совпадений до `,c.jsx(n.code,{children:`isMounted.value === true`}),` (или `,c.jsx(n.code,{children:`isDomRuntime()`}),`, если флаг не передан).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расширяемая архитектура`}),` — предоставляет `,c.jsx(n.code,{children:`protected`}),`-методы (`,c.jsx(n.code,{children:`isClient`}),`, `,c.jsx(n.code,{children:`getValidationItemNone`}),`, `,c.jsx(n.code,{children:`checkByInput`}),`, `,c.jsx(n.code,{children:`checkGlobal`}),`, `,c.jsx(n.code,{children:`checkItem`}),`), используемые специализированными подклассами, такими как `,c.jsx(n.code,{children:`InputPhoneValidation`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует координатор валидации входными свойствами только для чтения и ленивыми геттерами зависимостей.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Входные свойства поля только для чтения (используется `,c.jsx(n.code,{children:`validationMessage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attributes: () => FieldAttributesInclude`}),` — Ленивый геттер, возвращающий `,c.jsx(n.code,{children:`listForCheck`}),` с атрибутами валидации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Ленивый геттер текущего значения и `,c.jsx(n.code,{children:`getToArray()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`change?: () => FieldChangeInclude | undefined`}),` — Необязательный ленивый геттер трекера изменения поля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Необязательный ленивый геттер пользовательских сообщений по `,c.jsx(n.code,{children:`ValidityState`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`match?: () => FieldMatchInclude | undefined`}),` — Необязательный ленивый геттер проверки совпадения значений полей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMounted?: Ref<boolean>`}),` — Необязательный реактивный флаг монтирования для предотвращения расхождений SSR.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldValidationInclude`}),` — Инициализированный экземпляр координатора валидации.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(n.h3,{id:`реактивное-состояние-и-геттеры`,children:`Реактивное состояние и геттеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: ComputedRef<FieldValidationItem>`}),` — Вычисляемый активный результат валидации с учётом глобальных, нативных и `,c.jsx(n.code,{children:`match`}),`-проверок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get message(): string`}),` — Возвращает `,c.jsx(n.code,{children:`props.validationMessage`}),` либо активный `,c.jsx(n.code,{children:`validityMessage`}),` / `,c.jsx(n.code,{children:`validationMessage`}),` при `,c.jsx(n.code,{children:`change?.()?.is() === true`}),`, иначе `,c.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`методы-валидации-и-экспонирование`,children:`Методы валидации и экспонирование`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`!item.value.status`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(validation: Event | Record<string, unknown> | FieldValidationItem): this`}),` — Устанавливает ручной `,c.jsx(n.code,{children:`FieldValidationItem`}),`, проверяет нативный `,c.jsx(n.code,{children:`HTMLInputElement`}),`/`,c.jsx(n.code,{children:`HTMLTextAreaElement`}),` с `,c.jsx(n.code,{children:`minLength`}),` (кэшируя только ошибки) или сбрасывает кэш.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`checkValidity(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`!isError()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expose(): Pick<FieldBasicExpose, 'checkValidity' | 'getValidationMessage' | 'isChanged'>`}),` — Возвращает стандартные методы валидации для `,c.jsx(n.code,{children:`defineExpose`}),` компонента и `,c.jsx(n.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`элемент-constructoritems`,children:`Элемент constructorItems`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Возвращает запись `,c.jsx(n.code,{children:`constructorItems`}),`, создающую `,c.jsx(n.code,{children:`FieldValidationInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string`}),` — Ключ группы валидации (по умолчанию `,c.jsx(n.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если значение валидно, `,c.jsx(n.code,{children:`false`}),` при ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validationMessage?: string`}),` — Нативное или пользовательское сообщение об ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validityMessage?: string`}),` — Локализованное сообщение об ошибке от `,c.jsx(n.code,{children:`FieldCodeInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validity?: ValidityState`}),` — Снимок нативного `,c.jsx(n.code,{children:`ValidityState`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Проверяемое значение.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldValidationInclude`}),` регистрируется в `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` в компонентах `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` (через `,c.jsx(n.code,{children:`InputPhoneValidation`}),`), `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),` и `,c.jsx(n.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};