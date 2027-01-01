import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldAttributesInclude - Сборка HTML-атрибутов поля`}),`
`,c.jsx(t.h1,{id:`класс-fieldattributesinclude`,children:`Класс FieldAttributesInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` формирует нормализованные наборы HTML-атрибутов для `,c.jsx(t.code,{children:`<input>`}),`, `,c.jsx(t.code,{children:`<textarea>`}),`, элементов checkbox/radio и скрытого элемента нативной HTML5-валидации. Он координирует свойства поля с опциональными помощниками `,c.jsx(t.code,{children:`FieldTypeInclude`}),`, `,c.jsx(t.code,{children:`FieldPatternInclude`}),`, `,c.jsx(t.code,{children:`FieldInputModeInclude`}),` и безопасно объединяет пользовательские `,c.jsx(t.code,{children:`inputAttrs`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Специализированные наборы атрибутов`}),` — предоставляет отдельные геттеры (`,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`listForCheck`}),`, `,c.jsx(t.code,{children:`listForCheckbox`}),`, `,c.jsx(t.code,{children:`listForInput`}),`, `,c.jsx(t.code,{children:`listForTextarea`}),`) для валидации, чекбоксов/переключателей, текстовых полей и многострочных полей (исключая `,c.jsx(t.code,{children:`type`}),` для `,c.jsx(t.code,{children:`<textarea>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Безопасная нормализация для валидации (`,c.jsx(t.code,{children:`listForCheck`}),`)`]}),` — приводит `,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'number-format'`}),` и `,c.jsx(t.code,{children:`'currency'`}),` к `,c.jsx(t.code,{children:`type: 'number'`}),` (не клонируя повторно `,c.jsx(t.code,{children:`'number'`}),`) при заполненных вычисленных `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),` или `,c.jsx(t.code,{children:`step`}),` (из `,c.jsx(t.code,{children:`props`}),` или `,c.jsx(t.code,{children:`inputAttrs`}),`, включая `,c.jsx(t.code,{children:`0`}),`), сохраняя типы даты/времени (`,c.jsx(t.code,{children:`'date'`}),`, `,c.jsx(t.code,{children:`'time'`}),`, `,c.jsx(t.code,{children:`'datetime'`}),`, `,c.jsx(t.code,{children:`'year-month'`}),`, `,c.jsx(t.code,{children:`'hour-minute'`}),`), `,c.jsx(t.code,{children:`'email'`}),`, `,c.jsx(t.code,{children:`'file'`}),`, `,c.jsx(t.code,{children:`'checkbox'`}),` и игнорируя пустые/пробельные/`,c.jsx(t.code,{children:`NaN`}),` границы.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Неразрушающее слияние `,c.jsx(t.code,{children:`inputAttrs`})]}),` — очищает `,c.jsx(t.code,{children:`undefined`}),`-ключи и ключи prototype pollution через `,c.jsx(t.code,{children:`getObjectNoUndefined`}),` перед `,c.jsx(t.code,{children:`mergeProps`}),`, исключая случайную перезапись вычисленных атрибутов.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` и опциональных помощников`]}),` — принимает обычные/реактивные объекты, Vue `,c.jsx(t.code,{children:`Ref`}),` или функции-геттеры для `,c.jsx(t.code,{children:`props`}),`, а также безопасно обрабатывает отсутствующие или возвращающие `,c.jsx(t.code,{children:`undefined`}),` колбэки (`,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`pattern`}),`, `,c.jsx(t.code,{children:`inputMode`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфность и расширяемость`}),` — не обращается к браузерному DOM и предоставляет `,c.jsx(t.code,{children:`protected`}),`-методы (`,c.jsx(t.code,{children:`getAttributes`}),`, `,c.jsx(t.code,{children:`getInputAttributes`}),`, `,c.jsx(t.code,{children:`getTextareaAttributes`}),`, `,c.jsx(t.code,{children:`getData`}),`) для переопределения в наследниках.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует сборщик атрибутов свойствами поля, опциональными ленивыми геттерами помощников и значением `,c.jsx(t.code,{children:`type`}),` по умолчанию.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Readonly<FieldAllProps>>`}),` — Свойства поля (обычный/реактивный объект, `,c.jsx(t.code,{children:`Ref`}),` или функция-геттер).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Необязательный колбэк-геттер, возвращающий помощник `,c.jsx(t.code,{children:`FieldTypeInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern?: () => FieldPatternInclude | undefined`}),` — Необязательный колбэк-геттер, возвращающий помощник `,c.jsx(t.code,{children:`FieldPatternInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputMode?: () => FieldInputModeInclude | undefined`}),` — Необязательный колбэк-геттер, возвращающий помощник `,c.jsx(t.code,{children:`FieldInputModeInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeDefault: string = 'text'`}),` — Значение `,c.jsx(t.code,{children:`type`}),` по умолчанию, используемое при отсутствии помощника `,c.jsx(t.code,{children:`type`}),` и непустого `,c.jsx(t.code,{children:`props.type`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` — Инициализированный экземпляр сборщика атрибутов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(t.h3,{id:`геттеры-наборов-атрибутов`,children:`Геттеры наборов атрибутов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get list(): Record<string, any>`}),` — Возвращает базовые атрибуты валидации (`,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`required`}),`, `,c.jsx(t.code,{children:`multiple`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, `,c.jsx(t.code,{children:`minlength`}),`, `,c.jsx(t.code,{children:`maxlength`}),`, `,c.jsx(t.code,{children:`accept`}),`, `,c.jsx(t.code,{children:`pattern`}),`), объединённые с очищенными `,c.jsx(t.code,{children:`inputAttrs`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForCheck(): Record<string, any>`}),` — Возвращает `,c.jsx(t.code,{children:`list`}),` для нативной проверки ограничений HTML5, приводя `,c.jsx(t.code,{children:`type`}),` к `,c.jsx(t.code,{children:`'number'`}),` для `,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'number-format'`}),` и `,c.jsx(t.code,{children:`'currency'`}),` при заполненном вычисленном `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),` или `,c.jsx(t.code,{children:`step`}),` (`,c.jsx(t.code,{children:`isFilledOrNumber`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForCheckbox(): Record<string, any>`}),` — Возвращает `,c.jsx(t.code,{children:`listForInput`}),` с добавлением `,c.jsx(t.code,{children:`value: props.valueVariant`}),`, если `,c.jsx(t.code,{children:`valueVariant`}),` задан (сохраняя `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),` и `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForInput(): Record<string, any>`}),` — Возвращает полный набор атрибутов `,c.jsx(t.code,{children:`<input>`}),` (базовые плюс `,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`capture`}),`, `,c.jsx(t.code,{children:`placeholder`}),`, `,c.jsx(t.code,{children:`readonly`}),`, `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`autofocus`}),`, `,c.jsx(t.code,{children:`tabindex`}),`, `,c.jsx(t.code,{children:`form`}),`, `,c.jsx(t.code,{children:`autocomplete`}),`, `,c.jsx(t.code,{children:`autocapitalize`}),`, `,c.jsx(t.code,{children:`inputMode`}),`, `,c.jsx(t.code,{children:`enterKeyHint`}),`, `,c.jsx(t.code,{children:`spellcheck`}),`, `,c.jsx(t.code,{children:`autocorrect`}),`), объединённый с очищенными `,c.jsx(t.code,{children:`inputAttrs`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForTextarea(): Record<string, any>`}),` — Возвращает `,c.jsx(t.code,{children:`listForInput`}),` без атрибута `,c.jsx(t.code,{children:`type`}),` для нативного элемента `,c.jsx(t.code,{children:`<textarea>`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldallprops-используемые-группы-атрибутов`,children:`FieldAllProps (используемые группы атрибутов)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Базовые и валидация`}),` — `,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`required`}),`, `,c.jsx(t.code,{children:`multiple`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, `,c.jsx(t.code,{children:`minlength`}),`, `,c.jsx(t.code,{children:`maxlength`}),`, `,c.jsx(t.code,{children:`accept`}),`, `,c.jsx(t.code,{children:`pattern`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ввод и UX`}),` — `,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`capture`}),`, `,c.jsx(t.code,{children:`placeholder`}),`, `,c.jsx(t.code,{children:`readonly`}),`, `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`autofocus`}),`, `,c.jsx(t.code,{children:`tabindex`}),`, `,c.jsx(t.code,{children:`form`}),`, `,c.jsx(t.code,{children:`autocomplete`}),`, `,c.jsx(t.code,{children:`autocapitalize`}),`, `,c.jsx(t.code,{children:`inputMode`}),`, `,c.jsx(t.code,{children:`enterKeyHint`}),`, `,c.jsx(t.code,{children:`spellcheck`}),`, `,c.jsx(t.code,{children:`autocorrect`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чекбокс и переопределения`}),` — `,c.jsx(t.code,{children:`valueVariant`}),`, `,c.jsx(t.code,{children:`inputAttrs`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldAttributesInclude`}),` регистрируется в `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SliderField`}),` и `,c.jsx(t.code,{children:`InputImage`}),` через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` и передаётся в `,c.jsx(t.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};