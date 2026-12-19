import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldInputCheckInclude - Помощник нативной валидации инпута`}),`
`,c.jsx(n.h1,{id:`класс-fieldinputcheckinclude`,children:`Класс FieldInputCheckInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` создаёт изолированный скрытый элемент `,c.jsx(n.code,{children:`<input>`}),` с заданными атрибутами и паттерном и выполняет нативную HTML5-валидацию (Constraint Validation) для переданных значений. Поддерживает текстовые, числовые, `,c.jsx(n.code,{children:`checkbox`}),`/`,c.jsx(n.code,{children:`radio`}),` и файловые инпуты (включая `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`FileList`}),`, `,c.jsx(n.code,{children:`FieldFileValue`}),` и предзаполненные URL), сопоставляет флаги `,c.jsx(n.code,{children:`ValidityState`}),` с кастомными сообщениями через `,c.jsx(n.code,{children:`FieldCodeInclude`}),`, отправляет ошибки в `,c.jsx(n.code,{children:`ErrorCenter`}),` и безопасно работает при SSR.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Нативная валидация (`,c.jsx(n.code,{children:`check()`}),` / `,c.jsx(n.code,{children:`checkByInput()`}),`)`]}),` — делегирует проверку `,c.jsx(n.code,{children:`pattern`}),`, `,c.jsx(n.code,{children:`required`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`minlength`}),`, `,c.jsx(n.code,{children:`maxlength`}),` и типа поля изолированному `,c.jsx(n.code,{children:`HTMLInputElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение типа проверяемого значения`}),` — сохраняет булевы значения для `,c.jsx(n.code,{children:`checkbox`}),`/`,c.jsx(n.code,{children:`radio`}),` (исключая возврат дефолтного HTML-значения `,c.jsx(n.code,{children:`'on'`}),`) и числовые значения, включая `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Расширенная поддержка файлов (`,c.jsx(n.code,{children:`type="file"`}),`)`]}),` — валидирует `,c.jsx(n.code,{children:`FileList`}),`, `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`File[]`}),`, `,c.jsx(n.code,{children:`FieldFileValue`}),` (`,c.jsx(n.code,{children:`{ file?: File, value?: string }`}),`) и URL-строки, синхронизирует `,c.jsx(n.code,{children:`DataTransfer`}),` при его доступности и маршрутизирует исключения в `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кастомные сообщения об ошибках`}),` — опционально использует `,c.jsx(n.code,{children:`FieldCodeInclude`}),` (`,c.jsx(n.code,{children:`code?: () => FieldCodeInclude | undefined`}),`) для вычисления `,c.jsx(n.code,{children:`validityMessage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфность`}),` — опирается на `,c.jsx(n.code,{children:`createElement()`}),`, на сервере оставляет `,c.jsx(n.code,{children:`input === undefined`}),` и возвращает безопасный fallback `,c.jsx(n.code,{children:`{ group, status: true, value }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`статические-утилиты`,children:`Статические утилиты`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FieldInputCheckInclude.getGroupDefault(): string`}),` — Возвращает имя группы валидации по умолчанию (`,c.jsx(n.code,{children:`'check'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Создаёт скрытый элемент `,c.jsx(n.code,{children:`<input>`}),` с атрибутами, вычисленными из `,c.jsx(n.code,{children:`pattern`}),` (строка, `,c.jsx(n.code,{children:`FieldPatternElement`}),` или функция-фабрика).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern: FieldPatternItemOrFunction`}),` — Строка регулярного паттерна, частичный объект атрибутов `,c.jsx(n.code,{children:`HTMLInputElement`}),` или фабричная функция.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string = FIELD_GROUP_DEFAULT`}),` — Идентификатор группы валидации (по умолчанию `,c.jsx(n.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Необязательный ленивый геттер резолвера пользовательских текстов ошибок.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldInputCheckInclude<Value>`}),` — Инициализированный экземпляр помощника валидации.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldInputCheckInclude } from '@dxtmisha/constructor'

const checker = new FieldInputCheckInclude(
  { type: 'email', required: true },
  'check',
  () => codeInclude
)
`})}),`
`,c.jsx(n.h3,{id:`валидация`,children:`Валидация`}),`
`,c.jsx(n.h4,{id:`check`,children:c.jsx(n.code,{children:`check`})}),`
`,c.jsxs(n.p,{children:[`Применяет `,c.jsx(n.code,{children:`value`}),` к скрытому `,c.jsx(n.code,{children:`<input>`}),` согласно его типу (`,c.jsx(n.code,{children:`checkbox`}),`/`,c.jsx(n.code,{children:`radio`}),`, `,c.jsx(n.code,{children:`file`}),` или строковое приведение) и возвращает нормализованный `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Проверяемое значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldValidationItem`}),` — Статус валидации, нативный `,c.jsx(n.code,{children:`validity`}),`, `,c.jsx(n.code,{children:`validationMessage`}),`, опциональный `,c.jsx(n.code,{children:`validityMessage`}),` и проверенное `,c.jsx(n.code,{children:`value`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = checker.check('user@example.com')
// { group: 'check', input, status: true, validationMessage: '', validity, ... }
`})}),`
`,c.jsx(n.h4,{id:`checkbyinput`,children:c.jsx(n.code,{children:`checkByInput`})}),`
`,c.jsxs(n.p,{children:[`Выполняет `,c.jsx(n.code,{children:`input.checkValidity()`}),` напрямую для любого `,c.jsx(n.code,{children:`HTMLInputElement`}),` или `,c.jsx(n.code,{children:`HTMLTextAreaElement`}),` и формирует `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: FieldElementDom`}),` — Нативный элемент `,c.jsx(n.code,{children:`<input>`}),` или `,c.jsx(n.code,{children:`<textarea>`}),` для проверки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Value`}),` — Необязательное явное значение для записи в результат вместо `,c.jsx(n.code,{children:`input.value`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldValidationItem`}),` — Результат валидации, сформированный на основе нативного `,c.jsx(n.code,{children:`validity`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = checker.checkByInput(nativeInputElement)
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldinputchecklistinclude`,children:`FieldInputCheckListInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<string, FieldInputCheckInclude>`}),` — Словарь, сопоставляющий имена групп маски или поля экземплярам `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),` (используется в `,c.jsx(n.code,{children:`MaskPattern`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldpatternitemorfunction`,children:`FieldPatternItemOrFunction`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | Partial<HTMLInputElement> | ((item?: FieldMasks) => string | Partial<HTMLInputElement>)`}),` — Поддерживаемые форматы паттерна/атрибутов, принимаемые конструктором.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldInputCheckInclude`}),` лениво создаётся на клиенте внутри `,c.jsx(n.code,{children:`FieldValidationInclude`}),` (для стандартной валидации полей) и `,c.jsx(n.code,{children:`MaskPattern`}),` (для каждой группы маски), а статический метод `,c.jsx(n.code,{children:`getGroupDefault()`}),` задаёт каноническую группу `,c.jsx(n.code,{children:`'check'`}),` в `,c.jsx(n.code,{children:`FieldValidationInclude`}),`, `,c.jsx(n.code,{children:`FieldMatchInclude`}),`, `,c.jsx(n.code,{children:`InputPhoneValidation`}),`, `,c.jsx(n.code,{children:`MaskValidation`}),` и `,c.jsx(n.code,{children:`MaskValue`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};