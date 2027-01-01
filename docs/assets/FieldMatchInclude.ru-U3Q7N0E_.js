import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldMatchInclude - Валидатор совпадения значений полей`}),`
`,c.jsx(t.h1,{id:`класс-fieldmatchinclude`,children:`Класс FieldMatchInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldMatchInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` проверяет совпадение текущего значения поля со значением другого элемента ввода (например, подтверждение пароля или email). Поддерживает сравнение по имени `,c.jsx(t.code,{children:`name`}),` / CSS-селектору, прямой ссылке `,c.jsx(t.code,{children:`HTMLInputElement`}),` или объекту конфигурации `,c.jsx(t.code,{children:`FieldMatchItem`}),` с кастомным текстом ошибки и резервной локализацией из `,c.jsx(t.code,{children:`TextInclude`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Гибкие цели сравнения (`,c.jsx(t.code,{children:`FieldMatch`}),`)`]}),` — принимает строку `,c.jsx(t.code,{children:`name`}),`/селектора, прямой экземпляр `,c.jsx(t.code,{children:`HTMLInputElement`}),` или объект `,c.jsx(t.code,{children:`{ name, validationMessage }`}),` (`,c.jsx(t.code,{children:`FieldMatchItem`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Корректное различение DOM-элементов`}),` — отличает объект `,c.jsx(t.code,{children:`FieldMatchItem`}),` от DOM-узла `,c.jsx(t.code,{children:`HTMLInputElement`}),`, поэтому прямая ссылка на элемент не подменяется на `,c.jsx(t.code,{children:`input.name`}),` или нативное `,c.jsx(t.code,{children:`input.validationMessage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Локализованный текст ошибки`}),` — в приоритете возвращает `,c.jsx(t.code,{children:`match.validationMessage`}),`, а при его отсутствии безопасно использует `,c.jsx(t.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфность`}),` — делегирует поиск DOM-элемента в `,c.jsx(t.code,{children:`FieldElementInclude.findByName()`}),` и защищает проверку `,c.jsx(t.code,{children:`Element`}),` через `,c.jsx(t.code,{children:`typeof Element === 'undefined'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует валидатор совпадения входными свойствами только для чтения и ленивыми геттерами элемента, значения и текстов.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Входные свойства поля только для чтения (используется `,c.jsx(t.code,{children:`props.match`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: () => FieldElementInclude`}),` — Ленивый геттер менеджера DOM-элемента поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Ленивый геттер менеджера значения поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: () => TextInclude | undefined`}),` — Необязательный ленивый геттер локализованных текстов (`,c.jsx(t.code,{children:`entriesMatch`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldMatchInclude`}),` — Инициализированный экземпляр валидатора совпадения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldMatchInclude } from '@dxtmisha/constructor'

const match = new FieldMatchInclude(
  { match: { name: 'password', validationMessage: 'Пароли должны совпадать' } },
  () => elementItem,
  () => valueItem,
  () => textItem
)
`})}),`
`,c.jsx(t.h3,{id:`состояние-и-конфигурация`,children:`Состояние и конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`props.match`}),` задан и не пуст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSelectors(): string | HTMLInputElement | undefined`}),` — Извлекает имя/селектор или прямую ссылку `,c.jsx(t.code,{children:`HTMLInputElement`}),` из `,c.jsx(t.code,{children:`props.match`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValidationMessage(): string`}),` — Возвращает `,c.jsx(t.code,{children:`match.validationMessage`}),` (для `,c.jsx(t.code,{children:`FieldMatchItem`}),`), иначе `,c.jsx(t.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`валидация`,children:`Валидация`}),`
`,c.jsx(t.h4,{id:`check`,children:c.jsx(t.code,{children:`check`})}),`
`,c.jsxs(t.p,{children:[`Находит целевой элемент через `,c.jsx(t.code,{children:`element().findByName(selectors)`}),` и сравнивает `,c.jsx(t.code,{children:`anyToString(input.value)`}),` с `,c.jsx(t.code,{children:`value().string`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Нет.`}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldValidationItem | undefined`}),` — Возвращает невалидный `,c.jsx(t.code,{children:`FieldValidationItem`}),` (`,c.jsx(t.code,{children:`status: false`}),`, `,c.jsx(t.code,{children:`group: 'check'`}),`) при расхождении значений или `,c.jsx(t.code,{children:`undefined`}),`, если значения совпадают, проверка выключена или целевой элемент не найден.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const error = match.check()
if (error) {
  console.log(error.validationMessage)
}
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldmatch`,children:`FieldMatch`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | HTMLInputElement | FieldMatchItem`}),` — Поддерживаемые форматы конфигурации совпадения.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldmatchitem`,children:`FieldMatchItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string | HTMLInputElement`}),` — Имя целевого поля, CSS-селектор или прямой `,c.jsx(t.code,{children:`HTMLInputElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validationMessage?: string`}),` — Пользовательское сообщение об ошибке, перекрывающее `,c.jsx(t.code,{children:`TextInclude.entriesMatch`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldMatchInclude`}),` регистрируется в `,c.jsx(t.code,{children:`Input`}),` через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` и вызывается в `,c.jsx(t.code,{children:`FieldValidationInclude`}),` на клиенте:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldElementInclude,
  FieldMatchInclude,
  FieldValidationInclude,
  FieldValueInclude,
  TextInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [this.props, this.element]
    },
    match: {
      item: FieldMatchInclude,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        () => this.i('value'),
        () => this.i('text')
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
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
    },
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};