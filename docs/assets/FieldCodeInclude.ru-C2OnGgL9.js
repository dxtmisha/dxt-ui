import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldCodeInclude - Разрешение кодов ошибок валидации`}),`
`,c.jsx(n.h1,{id:`класс-fieldcodeinclude`,children:`Класс FieldCodeInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldCodeInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` разрешает пользовательские сообщения об ошибках валидации из `,c.jsx(n.code,{children:`props.validationCode`}),` на основе объекта `,c.jsx(n.code,{children:`ValidityState`}),`. Поддерживает как единую глобальную строку ошибки, так и карту соответствия флагов `,c.jsx(n.code,{children:`ValidityState`}),`, корректно обходя геттеры прототипа нативного Web IDL `,c.jsx(n.code,{children:`ValidityState`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальная строка и карта флагов`}),` — возвращает строковый `,c.jsx(n.code,{children:`validationCode`}),` напрямую для любого невалидного состояния либо находит подходящее сообщение в карте `,c.jsx(n.code,{children:`FieldValidityCodeItem`}),` (`,c.jsx(n.code,{children:`valueMissing`}),`, `,c.jsx(n.code,{children:`typeMismatch`}),`, `,c.jsx(n.code,{children:`patternMismatch`}),`, `,c.jsx(n.code,{children:`tooShort`}),`, `,c.jsx(n.code,{children:`tooLong`}),`, `,c.jsx(n.code,{children:`rangeUnderflow`}),`, `,c.jsx(n.code,{children:`rangeOverflow`}),`, `,c.jsx(n.code,{children:`stepMismatch`}),`, `,c.jsx(n.code,{children:`badInput`}),`, `,c.jsx(n.code,{children:`customError`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Совместимость с Web IDL `,c.jsx(n.code,{children:`ValidityState`})]}),` — обходит `,c.jsx(n.code,{children:`state`}),` через `,c.jsx(n.code,{children:`for...in`}),` со строгой проверкой `,c.jsx(n.code,{children:`=== true`}),`, корректно считывая геттеры прототипа на реальных экземплярах `,c.jsx(n.code,{children:`HTMLInputElement.validity`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обработка нескольких флагов и защита прототипа`}),` — пропускает `,c.jsx(n.code,{children:`undefined`}),`-записи карты для перехода к следующему активному флагу, проверяет собственные ключи через `,c.jsx(n.code,{children:`hasKey`}),` и защищён от не-объектных и массивных значений в рантайме через `,c.jsx(n.code,{children:`isObject`}),`, `,c.jsx(n.code,{children:`isObjectNotArray`}),` и `,c.jsx(n.code,{children:`isString`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Эргономичная типизация частичного состояния`}),` — принимает `,c.jsx(n.code,{children:`Readonly<Partial<ValidityState>>`}),`, поддерживая как нативный `,c.jsx(n.code,{children:`HTMLInputElement.validity`}),`, так и облегчённые объекты состояния без приведений типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфность`}),` — не обращается к браузерному DOM и детерминированно работает в Node.js SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует резолвер сообщений валидации неизменяемыми свойствами поля с `,c.jsx(n.code,{children:`validationCode`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля с опциональной строкой или картой `,c.jsx(n.code,{children:`validationCode`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldCodeInclude`}),` — Инициализированный экземпляр резолвера кодов ошибок.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldCodeInclude } from '@dxtmisha/constructor'

const codeInclude = new FieldCodeInclude({
  validationCode: {
    valueMissing: 'Обязательное поле',
    typeMismatch: 'Введите корректный email'
  }
})
`})}),`
`,c.jsx(n.h3,{id:`разрешение-текста-ошибки`,children:`Разрешение текста ошибки`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Возвращает пользовательское сообщение об ошибке для невалидного `,c.jsx(n.code,{children:`ValidityState`}),`. Возвращает `,c.jsx(n.code,{children:`undefined`}),`, если `,c.jsx(n.code,{children:`state`}),` отсутствует, `,c.jsx(n.code,{children:`state.valid`}),` равно `,c.jsx(n.code,{children:`true`}),`, `,c.jsx(n.code,{children:`props.validationCode`}),` не задан или ни один активный флаг не соответствует настроенному строковому сообщению.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`state?: Readonly<Partial<ValidityState>>`}),` — Нативный объект `,c.jsx(n.code,{children:`HTMLInputElement.validity`}),` или частичное состояние валидности.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Пользовательский текст ошибки (включая явное переопределение пустой строкой `,c.jsx(n.code,{children:`''`}),` в карте) или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const message = codeInclude.get(inputElement.validity)
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldvaliditycodeitem`,children:`FieldValidityCodeItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[K in keyof ValidityState]?: string`}),` — Карта флагов ошибок `,c.jsx(n.code,{children:`ValidityState`}),` с пользовательскими текстами сообщений.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldvaliditycode`,children:`FieldValidityCode`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | FieldValidityCodeItem`}),` — Глобальная строка ошибки или карта сообщений по флагам, передаваемые в `,c.jsx(n.code,{children:`props.validationCode`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldCodeInclude`}),` регистрируется в оркестраторах полей (`,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),`, `,c.jsx(n.code,{children:`SliderField`}),`) через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` и лениво используется в `,c.jsx(n.code,{children:`FieldValidationInclude`}),` и `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};