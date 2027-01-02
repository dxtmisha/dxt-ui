import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldInputCheckInclude - Помощник нативной валидации инпута`}),`
`,c.jsx(t.h1,{id:`класс-fieldinputcheckinclude`,children:`Класс FieldInputCheckInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` создаёт изолированный скрытый элемент `,c.jsx(t.code,{children:`<input>`}),` с заданными атрибутами и паттерном и выполняет нативную HTML5-валидацию (Constraint Validation) для переданных значений. Поддерживает текстовые, числовые, `,c.jsx(t.code,{children:`checkbox`}),`/`,c.jsx(t.code,{children:`radio`}),` и файловые инпуты (включая `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`FileList`}),`, `,c.jsx(t.code,{children:`FieldFileValue`}),` и предзаполненные URL), сопоставляет флаги `,c.jsx(t.code,{children:`ValidityState`}),` с кастомными сообщениями через `,c.jsx(t.code,{children:`FieldCodeInclude`}),`, отправляет ошибки в `,c.jsx(t.code,{children:`ErrorCenter`}),` и безопасно работает при SSR.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Нативная валидация (`,c.jsx(t.code,{children:`check()`}),` / `,c.jsx(t.code,{children:`checkByInput()`}),`)`]}),` — делегирует проверку `,c.jsx(t.code,{children:`pattern`}),`, `,c.jsx(t.code,{children:`required`}),`, `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`minlength`}),`, `,c.jsx(t.code,{children:`maxlength`}),` и типа поля изолированному `,c.jsx(t.code,{children:`HTMLInputElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение типа проверяемого значения`}),` — сохраняет булевы значения для `,c.jsx(t.code,{children:`checkbox`}),`/`,c.jsx(t.code,{children:`radio`}),` (исключая возврат дефолтного HTML-значения `,c.jsx(t.code,{children:`'on'`}),`) и числовые значения, включая `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Расширенная поддержка файлов (`,c.jsx(t.code,{children:`type="file"`}),`)`]}),` — валидирует `,c.jsx(t.code,{children:`FileList`}),`, `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`File[]`}),`, `,c.jsx(t.code,{children:`FieldFileValue`}),` (`,c.jsx(t.code,{children:`{ file?: File, value?: string }`}),`) и URL-строки, синхронизирует `,c.jsx(t.code,{children:`DataTransfer`}),` при его доступности и маршрутизирует исключения в `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кастомные сообщения об ошибках`}),` — опционально использует `,c.jsx(t.code,{children:`FieldCodeInclude`}),` (`,c.jsx(t.code,{children:`code?: () => FieldCodeInclude | undefined`}),`) для вычисления `,c.jsx(t.code,{children:`validityMessage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфность`}),` — опирается на `,c.jsx(t.code,{children:`createElement()`}),`, на сервере оставляет `,c.jsx(t.code,{children:`input === undefined`}),` и возвращает безопасный fallback `,c.jsx(t.code,{children:`{ group, status: true, value }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`статические-утилиты`,children:`Статические утилиты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FieldInputCheckInclude.getGroupDefault(): string`}),` — Возвращает имя группы валидации по умолчанию (`,c.jsx(t.code,{children:`'check'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Создаёт скрытый элемент `,c.jsx(t.code,{children:`<input>`}),` с атрибутами, вычисленными из `,c.jsx(t.code,{children:`pattern`}),` (строка, `,c.jsx(t.code,{children:`FieldPatternElement`}),` или функция-фабрика).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern: FieldPatternItemOrFunction`}),` — Строка регулярного паттерна, частичный объект атрибутов `,c.jsx(t.code,{children:`HTMLInputElement`}),` или фабричная функция.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string = FIELD_GROUP_DEFAULT`}),` — Идентификатор группы валидации (по умолчанию `,c.jsx(t.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Необязательный ленивый геттер резолвера пользовательских текстов ошибок.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldInputCheckInclude<Value>`}),` — Инициализированный экземпляр помощника валидации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldInputCheckInclude } from '@dxtmisha/constructor'

const checker = new FieldInputCheckInclude(
  { type: 'email', required: true },
  'check',
  () => codeInclude
)
`})}),`
`,c.jsx(t.h3,{id:`валидация`,children:`Валидация`}),`
`,c.jsx(t.h4,{id:`check`,children:c.jsx(t.code,{children:`check`})}),`
`,c.jsxs(t.p,{children:[`Применяет `,c.jsx(t.code,{children:`value`}),` к скрытому `,c.jsx(t.code,{children:`<input>`}),` согласно его типу (`,c.jsx(t.code,{children:`checkbox`}),`/`,c.jsx(t.code,{children:`radio`}),`, `,c.jsx(t.code,{children:`file`}),` или строковое приведение) и возвращает нормализованный `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Проверяемое значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldValidationItem`}),` — Статус валидации, нативный `,c.jsx(t.code,{children:`validity`}),`, `,c.jsx(t.code,{children:`validationMessage`}),`, опциональный `,c.jsx(t.code,{children:`validityMessage`}),` и проверенное `,c.jsx(t.code,{children:`value`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = checker.check('user@example.com')
// { group: 'check', input, status: true, validationMessage: '', validity, ... }
`})}),`
`,c.jsx(t.h4,{id:`checkbyinput`,children:c.jsx(t.code,{children:`checkByInput`})}),`
`,c.jsxs(t.p,{children:[`Выполняет `,c.jsx(t.code,{children:`input.checkValidity()`}),` напрямую для любого `,c.jsx(t.code,{children:`HTMLInputElement`}),` или `,c.jsx(t.code,{children:`HTMLTextAreaElement`}),` и формирует `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: FieldElementDom`}),` — Нативный элемент `,c.jsx(t.code,{children:`<input>`}),` или `,c.jsx(t.code,{children:`<textarea>`}),` для проверки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Value`}),` — Необязательное явное значение для записи в результат вместо `,c.jsx(t.code,{children:`input.value`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldValidationItem`}),` — Результат валидации, сформированный на основе нативного `,c.jsx(t.code,{children:`validity`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = checker.checkByInput(nativeInputElement)
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldinputchecklistinclude`,children:`FieldInputCheckListInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<string, FieldInputCheckInclude>`}),` — Словарь, сопоставляющий имена групп маски или поля экземплярам `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),` (используется в `,c.jsx(t.code,{children:`MaskPattern`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldpatternitemorfunction`,children:`FieldPatternItemOrFunction`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | Partial<HTMLInputElement> | ((item?: FieldMasks) => string | Partial<HTMLInputElement>)`}),` — Поддерживаемые форматы паттерна/атрибутов, принимаемые конструктором.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldInputCheckInclude`}),` лениво создаётся на клиенте внутри `,c.jsx(t.code,{children:`FieldValidationInclude`}),` (для стандартной валидации полей) и `,c.jsx(t.code,{children:`MaskPattern`}),` (для каждой группы маски), а статический метод `,c.jsx(t.code,{children:`getGroupDefault()`}),` задаёт каноническую группу `,c.jsx(t.code,{children:`'check'`}),` в `,c.jsx(t.code,{children:`FieldValidationInclude`}),`, `,c.jsx(t.code,{children:`FieldMatchInclude`}),`, `,c.jsx(t.code,{children:`InputPhoneValidation`}),`, `,c.jsx(t.code,{children:`MaskValidation`}),` и `,c.jsx(t.code,{children:`MaskValue`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional'
import { FieldInputCheckInclude } from '@dxtmisha/constructor'

const inputChecker = computed(() => {
  if (isDomRuntime()) {
    return new FieldInputCheckInclude(
      attributes.listForCheck,
      FieldInputCheckInclude.getGroupDefault(),
      () => codeInclude
    )
  }

  return undefined
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};