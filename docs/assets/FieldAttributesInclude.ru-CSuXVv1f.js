import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldAttributesInclude - Сборка HTML-атрибутов поля`}),`
`,c.jsx(n.h1,{id:`класс-fieldattributesinclude`,children:`Класс FieldAttributesInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` формирует нормализованные наборы HTML-атрибутов для `,c.jsx(n.code,{children:`<input>`}),`, `,c.jsx(n.code,{children:`<textarea>`}),`, элементов checkbox/radio и скрытого элемента нативной HTML5-валидации. Он координирует свойства поля с опциональными помощниками `,c.jsx(n.code,{children:`FieldTypeInclude`}),`, `,c.jsx(n.code,{children:`FieldPatternInclude`}),`, `,c.jsx(n.code,{children:`FieldInputModeInclude`}),` и безопасно объединяет пользовательские `,c.jsx(n.code,{children:`inputAttrs`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Специализированные наборы атрибутов`}),` — предоставляет отдельные геттеры (`,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`listForCheck`}),`, `,c.jsx(n.code,{children:`listForCheckbox`}),`, `,c.jsx(n.code,{children:`listForInput`}),`, `,c.jsx(n.code,{children:`listForTextarea`}),`) для валидации, чекбоксов/переключателей, текстовых полей и многострочных полей (исключая `,c.jsx(n.code,{children:`type`}),` для `,c.jsx(n.code,{children:`<textarea>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Безопасная нормализация для валидации (`,c.jsx(n.code,{children:`listForCheck`}),`)`]}),` — приводит `,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'number-format'`}),` и `,c.jsx(n.code,{children:`'currency'`}),` к `,c.jsx(n.code,{children:`type: 'number'`}),` (не клонируя повторно `,c.jsx(n.code,{children:`'number'`}),`) при заполненных вычисленных `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),` или `,c.jsx(n.code,{children:`step`}),` (из `,c.jsx(n.code,{children:`props`}),` или `,c.jsx(n.code,{children:`inputAttrs`}),`, включая `,c.jsx(n.code,{children:`0`}),`), сохраняя типы даты/времени (`,c.jsx(n.code,{children:`'date'`}),`, `,c.jsx(n.code,{children:`'time'`}),`, `,c.jsx(n.code,{children:`'datetime'`}),`, `,c.jsx(n.code,{children:`'year-month'`}),`, `,c.jsx(n.code,{children:`'hour-minute'`}),`), `,c.jsx(n.code,{children:`'email'`}),`, `,c.jsx(n.code,{children:`'file'`}),`, `,c.jsx(n.code,{children:`'checkbox'`}),` и игнорируя пустые/пробельные/`,c.jsx(n.code,{children:`NaN`}),` границы.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Неразрушающее слияние `,c.jsx(n.code,{children:`inputAttrs`})]}),` — очищает `,c.jsx(n.code,{children:`undefined`}),`-ключи и ключи prototype pollution через `,c.jsx(n.code,{children:`getObjectNoUndefined`}),` перед `,c.jsx(n.code,{children:`mergeProps`}),`, исключая случайную перезапись вычисленных атрибутов.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` и опциональных помощников`]}),` — принимает обычные/реактивные объекты, Vue `,c.jsx(n.code,{children:`Ref`}),` или функции-геттеры для `,c.jsx(n.code,{children:`props`}),`, а также безопасно обрабатывает отсутствующие или возвращающие `,c.jsx(n.code,{children:`undefined`}),` колбэки (`,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`pattern`}),`, `,c.jsx(n.code,{children:`inputMode`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфность и расширяемость`}),` — не обращается к браузерному DOM и предоставляет `,c.jsx(n.code,{children:`protected`}),`-методы (`,c.jsx(n.code,{children:`getAttributes`}),`, `,c.jsx(n.code,{children:`getInputAttributes`}),`, `,c.jsx(n.code,{children:`getTextareaAttributes`}),`, `,c.jsx(n.code,{children:`getData`}),`) для переопределения в наследниках.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует сборщик атрибутов свойствами поля, опциональными ленивыми геттерами помощников и значением `,c.jsx(n.code,{children:`type`}),` по умолчанию.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Readonly<FieldAllProps>>`}),` — Свойства поля (обычный/реактивный объект, `,c.jsx(n.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Необязательный колбэк-геттер, возвращающий помощник `,c.jsx(n.code,{children:`FieldTypeInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern?: () => FieldPatternInclude | undefined`}),` — Необязательный колбэк-геттер, возвращающий помощник `,c.jsx(n.code,{children:`FieldPatternInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputMode?: () => FieldInputModeInclude | undefined`}),` — Необязательный колбэк-геттер, возвращающий помощник `,c.jsx(n.code,{children:`FieldInputModeInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeDefault: string = 'text'`}),` — Значение `,c.jsx(n.code,{children:`type`}),` по умолчанию, используемое при отсутствии помощника `,c.jsx(n.code,{children:`type`}),` и непустого `,c.jsx(n.code,{children:`props.type`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` — Инициализированный экземпляр сборщика атрибутов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  FieldAttributesInclude,
  FieldInputModeInclude,
  FieldPatternInclude,
  FieldTypeInclude
} from '@dxtmisha/constructor'

const props = { type: 'email', name: 'contact', required: true } as const
const type = new FieldTypeInclude(props)
const pattern = new FieldPatternInclude(props)
const inputMode = new FieldInputModeInclude(props)

const attributes = new FieldAttributesInclude(
  props,
  () => type,
  () => pattern,
  () => inputMode
)
`})}),`
`,c.jsx(n.h3,{id:`геттеры-наборов-атрибутов`,children:`Геттеры наборов атрибутов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get list(): Record<string, any>`}),` — Возвращает базовые атрибуты валидации (`,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`required`}),`, `,c.jsx(n.code,{children:`multiple`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`minlength`}),`, `,c.jsx(n.code,{children:`maxlength`}),`, `,c.jsx(n.code,{children:`accept`}),`, `,c.jsx(n.code,{children:`pattern`}),`), объединённые с очищенными `,c.jsx(n.code,{children:`inputAttrs`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForCheck(): Record<string, any>`}),` — Возвращает `,c.jsx(n.code,{children:`list`}),` для нативной проверки ограничений HTML5, приводя `,c.jsx(n.code,{children:`type`}),` к `,c.jsx(n.code,{children:`'number'`}),` для `,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'number-format'`}),` и `,c.jsx(n.code,{children:`'currency'`}),` при заполненном вычисленном `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),` или `,c.jsx(n.code,{children:`step`}),` (`,c.jsx(n.code,{children:`isFilledOrNumber`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForCheckbox(): Record<string, any>`}),` — Возвращает `,c.jsx(n.code,{children:`listForInput`}),` с добавлением `,c.jsx(n.code,{children:`value: props.valueVariant`}),`, если `,c.jsx(n.code,{children:`valueVariant`}),` задан (сохраняя `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),` и `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForInput(): Record<string, any>`}),` — Возвращает полный набор атрибутов `,c.jsx(n.code,{children:`<input>`}),` (базовые плюс `,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`capture`}),`, `,c.jsx(n.code,{children:`placeholder`}),`, `,c.jsx(n.code,{children:`readonly`}),`, `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`autofocus`}),`, `,c.jsx(n.code,{children:`tabindex`}),`, `,c.jsx(n.code,{children:`form`}),`, `,c.jsx(n.code,{children:`autocomplete`}),`, `,c.jsx(n.code,{children:`autocapitalize`}),`, `,c.jsx(n.code,{children:`inputMode`}),`, `,c.jsx(n.code,{children:`enterKeyHint`}),`, `,c.jsx(n.code,{children:`spellcheck`}),`, `,c.jsx(n.code,{children:`autocorrect`}),`), объединённый с очищенными `,c.jsx(n.code,{children:`inputAttrs`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForTextarea(): Record<string, any>`}),` — Возвращает `,c.jsx(n.code,{children:`listForInput`}),` без атрибута `,c.jsx(n.code,{children:`type`}),` для нативного элемента `,c.jsx(n.code,{children:`<textarea>`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldallprops-используемые-группы-атрибутов`,children:`FieldAllProps (используемые группы атрибутов)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Базовые и валидация`}),` — `,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`required`}),`, `,c.jsx(n.code,{children:`multiple`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`minlength`}),`, `,c.jsx(n.code,{children:`maxlength`}),`, `,c.jsx(n.code,{children:`accept`}),`, `,c.jsx(n.code,{children:`pattern`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ввод и UX`}),` — `,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`capture`}),`, `,c.jsx(n.code,{children:`placeholder`}),`, `,c.jsx(n.code,{children:`readonly`}),`, `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`autofocus`}),`, `,c.jsx(n.code,{children:`tabindex`}),`, `,c.jsx(n.code,{children:`form`}),`, `,c.jsx(n.code,{children:`autocomplete`}),`, `,c.jsx(n.code,{children:`autocapitalize`}),`, `,c.jsx(n.code,{children:`inputMode`}),`, `,c.jsx(n.code,{children:`enterKeyHint`}),`, `,c.jsx(n.code,{children:`spellcheck`}),`, `,c.jsx(n.code,{children:`autocorrect`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чекбокс и переопределения`}),` — `,c.jsx(n.code,{children:`valueVariant`}),`, `,c.jsx(n.code,{children:`inputAttrs`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldAttributesInclude`}),` регистрируется в `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SliderField`}),` и `,c.jsx(n.code,{children:`InputImage`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` и передаётся в `,c.jsx(n.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldInputModeInclude,
  FieldPatternInclude,
  FieldTypeInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    },
    pattern: {
      item: FieldPatternInclude,
      parameters: () => [this.props]
    },
    inputMode: {
      item: FieldInputModeInclude,
      parameters: () => [this.props]
    },
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        () => this.i('type'),
        () => this.i('pattern'),
        () => this.i('inputMode')
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};