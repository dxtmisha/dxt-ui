import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldCodeInclude - Разрешение кодов ошибок валидации`}),`
`,c.jsx(t.h1,{id:`класс-fieldcodeinclude`,children:`Класс FieldCodeInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldCodeInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` разрешает пользовательские сообщения об ошибках валидации из `,c.jsx(t.code,{children:`props.validationCode`}),` на основе объекта `,c.jsx(t.code,{children:`ValidityState`}),`. Поддерживает как единую глобальную строку ошибки, так и карту соответствия флагов `,c.jsx(t.code,{children:`ValidityState`}),`, корректно обходя геттеры прототипа нативного Web IDL `,c.jsx(t.code,{children:`ValidityState`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальная строка и карта флагов`}),` — возвращает строковый `,c.jsx(t.code,{children:`validationCode`}),` напрямую для любого невалидного состояния либо находит подходящее сообщение в карте `,c.jsx(t.code,{children:`FieldValidityCodeItem`}),` (`,c.jsx(t.code,{children:`valueMissing`}),`, `,c.jsx(t.code,{children:`typeMismatch`}),`, `,c.jsx(t.code,{children:`patternMismatch`}),`, `,c.jsx(t.code,{children:`tooShort`}),`, `,c.jsx(t.code,{children:`tooLong`}),`, `,c.jsx(t.code,{children:`rangeUnderflow`}),`, `,c.jsx(t.code,{children:`rangeOverflow`}),`, `,c.jsx(t.code,{children:`stepMismatch`}),`, `,c.jsx(t.code,{children:`badInput`}),`, `,c.jsx(t.code,{children:`customError`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Совместимость с Web IDL `,c.jsx(t.code,{children:`ValidityState`})]}),` — обходит `,c.jsx(t.code,{children:`state`}),` через `,c.jsx(t.code,{children:`for...in`}),` со строгой проверкой `,c.jsx(t.code,{children:`=== true`}),`, корректно считывая геттеры прототипа на реальных экземплярах `,c.jsx(t.code,{children:`HTMLInputElement.validity`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обработка нескольких флагов и защита прототипа`}),` — пропускает `,c.jsx(t.code,{children:`undefined`}),`-записи карты для перехода к следующему активному флагу, проверяет собственные ключи через `,c.jsx(t.code,{children:`hasKey`}),` и защищён от не-объектных и массивных значений в рантайме через `,c.jsx(t.code,{children:`isObject`}),`, `,c.jsx(t.code,{children:`isObjectNotArray`}),` и `,c.jsx(t.code,{children:`isString`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Эргономичная типизация частичного состояния`}),` — принимает `,c.jsx(t.code,{children:`Readonly<Partial<ValidityState>>`}),`, поддерживая как нативный `,c.jsx(t.code,{children:`HTMLInputElement.validity`}),`, так и облегчённые объекты состояния без приведений типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфность`}),` — не обращается к браузерному DOM и детерминированно работает в Node.js SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует резолвер сообщений валидации неизменяемыми свойствами поля с `,c.jsx(t.code,{children:`validationCode`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля с опциональной строкой или картой `,c.jsx(t.code,{children:`validationCode`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldCodeInclude`}),` — Инициализированный экземпляр резолвера кодов ошибок.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldCodeInclude } from '@dxtmisha/constructor'

const codeInclude = new FieldCodeInclude({
  validationCode: {
    valueMissing: 'Обязательное поле',
    typeMismatch: 'Введите корректный email'
  }
})
`})}),`
`,c.jsx(t.h3,{id:`разрешение-текста-ошибки`,children:`Разрешение текста ошибки`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Возвращает пользовательское сообщение об ошибке для невалидного `,c.jsx(t.code,{children:`ValidityState`}),`. Возвращает `,c.jsx(t.code,{children:`undefined`}),`, если `,c.jsx(t.code,{children:`state`}),` отсутствует, `,c.jsx(t.code,{children:`state.valid`}),` равно `,c.jsx(t.code,{children:`true`}),`, `,c.jsx(t.code,{children:`props.validationCode`}),` не задан или ни один активный флаг не соответствует настроенному строковому сообщению.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`state?: Readonly<Partial<ValidityState>>`}),` — Нативный объект `,c.jsx(t.code,{children:`HTMLInputElement.validity`}),` или частичное состояние валидности.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Пользовательский текст ошибки (включая явное переопределение пустой строкой `,c.jsx(t.code,{children:`''`}),` в карте) или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const message = codeInclude.get(inputElement.validity)
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldvaliditycodeitem`,children:`FieldValidityCodeItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[K in keyof ValidityState]?: string`}),` — Карта флагов ошибок `,c.jsx(t.code,{children:`ValidityState`}),` с пользовательскими текстами сообщений.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldvaliditycode`,children:`FieldValidityCode`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | FieldValidityCodeItem`}),` — Глобальная строка ошибки или карта сообщений по флагам, передаваемые в `,c.jsx(t.code,{children:`props.validationCode`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldCodeInclude`}),` регистрируется в оркестраторах полей (`,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),`, `,c.jsx(t.code,{children:`SliderField`}),`) через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` и лениво используется в `,c.jsx(t.code,{children:`FieldValidationInclude`}),` и `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldCodeInclude,
  FieldValidationInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    code: {
      item: FieldCodeInclude,
      parameters: () => [this.props]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change'),
        () => this.i('code')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};