import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldMatchInclude - Валидатор совпадения значений полей`}),`
`,c.jsx(n.h1,{id:`класс-fieldmatchinclude`,children:`Класс FieldMatchInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldMatchInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` проверяет совпадение текущего значения поля со значением другого элемента ввода (например, подтверждение пароля или email). Поддерживает сравнение по имени `,c.jsx(n.code,{children:`name`}),` / CSS-селектору, прямой ссылке `,c.jsx(n.code,{children:`HTMLInputElement`}),` или объекту конфигурации `,c.jsx(n.code,{children:`FieldMatchItem`}),` с кастомным текстом ошибки и резервной локализацией из `,c.jsx(n.code,{children:`TextInclude`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Гибкие цели сравнения (`,c.jsx(n.code,{children:`FieldMatch`}),`)`]}),` — принимает строку `,c.jsx(n.code,{children:`name`}),`/селектора, прямой экземпляр `,c.jsx(n.code,{children:`HTMLInputElement`}),` или объект `,c.jsx(n.code,{children:`{ name, validationMessage }`}),` (`,c.jsx(n.code,{children:`FieldMatchItem`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Корректное различение DOM-элементов`}),` — отличает объект `,c.jsx(n.code,{children:`FieldMatchItem`}),` от DOM-узла `,c.jsx(n.code,{children:`HTMLInputElement`}),`, поэтому прямая ссылка на элемент не подменяется на `,c.jsx(n.code,{children:`input.name`}),` или нативное `,c.jsx(n.code,{children:`input.validationMessage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Локализованный текст ошибки`}),` — в приоритете возвращает `,c.jsx(n.code,{children:`match.validationMessage`}),`, а при его отсутствии безопасно использует `,c.jsx(n.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфность`}),` — делегирует поиск DOM-элемента в `,c.jsx(n.code,{children:`FieldElementInclude.findByName()`}),` и защищает проверку `,c.jsx(n.code,{children:`Element`}),` через `,c.jsx(n.code,{children:`typeof Element === 'undefined'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует валидатор совпадения входными свойствами только для чтения и ленивыми геттерами элемента, значения и текстов.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Входные свойства поля только для чтения (используется `,c.jsx(n.code,{children:`props.match`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: () => FieldElementInclude`}),` — Ленивый геттер менеджера DOM-элемента поля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Ленивый геттер менеджера значения поля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: () => TextInclude | undefined`}),` — Необязательный ленивый геттер локализованных текстов (`,c.jsx(n.code,{children:`entriesMatch`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldMatchInclude`}),` — Инициализированный экземпляр валидатора совпадения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldMatchInclude } from '@dxtmisha/constructor'

const match = new FieldMatchInclude(
  { match: { name: 'password', validationMessage: 'Пароли должны совпадать' } },
  () => elementItem,
  () => valueItem,
  () => textItem
)
`})}),`
`,c.jsx(n.h3,{id:`состояние-и-конфигурация`,children:`Состояние и конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`props.match`}),` задан и не пуст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSelectors(): string | HTMLInputElement | undefined`}),` — Извлекает имя/селектор или прямую ссылку `,c.jsx(n.code,{children:`HTMLInputElement`}),` из `,c.jsx(n.code,{children:`props.match`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValidationMessage(): string`}),` — Возвращает `,c.jsx(n.code,{children:`match.validationMessage`}),` (для `,c.jsx(n.code,{children:`FieldMatchItem`}),`), иначе `,c.jsx(n.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`валидация`,children:`Валидация`}),`
`,c.jsx(n.h4,{id:`check`,children:c.jsx(n.code,{children:`check`})}),`
`,c.jsxs(n.p,{children:[`Находит целевой элемент через `,c.jsx(n.code,{children:`element().findByName(selectors)`}),` и сравнивает `,c.jsx(n.code,{children:`anyToString(input.value)`}),` с `,c.jsx(n.code,{children:`value().string`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Нет.`}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldValidationItem | undefined`}),` — Возвращает невалидный `,c.jsx(n.code,{children:`FieldValidationItem`}),` (`,c.jsx(n.code,{children:`status: false`}),`, `,c.jsx(n.code,{children:`group: 'check'`}),`) при расхождении значений или `,c.jsx(n.code,{children:`undefined`}),`, если значения совпадают, проверка выключена или целевой элемент не найден.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const error = match.check()
if (error) {
  console.log(error.validationMessage)
}
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldmatch`,children:`FieldMatch`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | HTMLInputElement | FieldMatchItem`}),` — Поддерживаемые форматы конфигурации совпадения.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldmatchitem`,children:`FieldMatchItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string | HTMLInputElement`}),` — Имя целевого поля, CSS-селектор или прямой `,c.jsx(n.code,{children:`HTMLInputElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validationMessage?: string`}),` — Пользовательское сообщение об ошибке, перекрывающее `,c.jsx(n.code,{children:`TextInclude.entriesMatch`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldMatchInclude`}),` регистрируется в `,c.jsx(n.code,{children:`Input`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` и вызывается в `,c.jsx(n.code,{children:`FieldValidationInclude`}),` на клиенте:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};