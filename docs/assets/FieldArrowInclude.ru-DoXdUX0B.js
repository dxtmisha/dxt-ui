import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldArrowInclude - Управление стрелками поля`}),`
`,c.jsx(t.h1,{id:`класс-fieldarrowinclude`,children:`Класс FieldArrowInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldArrowInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` управляет стрелками ввода (`,c.jsx(t.code,{children:`stepper`}),` и `,c.jsx(t.code,{children:`carousel`}),`) для числовых и пошаговых полей. Он вычисляет фактический режим стрелок (`,c.jsx(t.code,{children:`auto`}),`, `,c.jsx(t.code,{children:`stepper`}),`, `,c.jsx(t.code,{children:`carousel`}),`, `,c.jsx(t.code,{children:`none`}),`), отслеживает состояния блокировки границ `,c.jsx(t.code,{children:`min`}),`/`,c.jsx(t.code,{children:`max`}),` и выполняет точное пошаговое изменение значения.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое определение режима`}),` — переводит `,c.jsx(t.code,{children:`arrow="auto"`}),` в `,c.jsx(t.code,{children:`'stepper'`}),`, когда `,c.jsx(t.code,{children:`FieldTypeInclude.item`}),` равен `,c.jsx(t.code,{children:`'number'`}),` или `,c.jsx(t.code,{children:`'number-format'`}),`, и оставляет `,c.jsx(t.code,{children:`is`}),` равным `,c.jsx(t.code,{children:`false`}),` для нечисловых типов ввода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Точная арифметика без дрейфа IEEE-754`}),` — учитывает десятичную точность текущего значения и шага (включая научную нотацию), благодаря чему дробные шаги (`,c.jsx(t.code,{children:`0.1`}),`, `,c.jsx(t.code,{children:`0.01`}),`, `,c.jsx(t.code,{children:`0.05`}),`) не приводят к артефактам вроде `,c.jsx(t.code,{children:`'0.30000000000000004'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Устойчивый парсинг шага и границ`}),` — отдаёт приоритет `,c.jsx(t.code,{children:`arrowStep`}),` над `,c.jsx(t.code,{children:`step`}),` с безопасным откатом к `,c.jsx(t.code,{children:`1`}),` при `,c.jsx(t.code,{children:`'any'`}),`, пустых, неположительных или нечисловых значениях; корректно парсит числовые и форматированные строковые `,c.jsx(t.code,{children:`min`}),`/`,c.jsx(t.code,{children:`max`}),`, игнорируя пустые и некорректные значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контроль границ и прямые переходы`}),` — предотвращает выход за `,c.jsx(t.code,{children:`min`}),`/`,c.jsx(t.code,{children:`max`}),` в `,c.jsx(t.code,{children:`previous()`}),`/`,c.jsx(t.code,{children:`next()`}),`, предоставляет флаги `,c.jsx(t.code,{children:`disabledPrevious`}),`/`,c.jsx(t.code,{children:`disabledNext`}),` и методы `,c.jsx(t.code,{children:`toMin()`}),`/`,c.jsx(t.code,{children:`toMax()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфность и ленивое DI`}),` — получает `,c.jsx(t.code,{children:`FieldValueInclude`}),` и `,c.jsx(t.code,{children:`FieldTypeInclude`}),` через функции-геттеры, не обращается к DOM и полностью детерминирован в Node.js SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует контроллер стрелок с неизменяемыми свойствами поля и ленивыми колбэками для значения и необязательного типа ввода.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля с параметрами `,c.jsx(t.code,{children:`arrow`}),`, `,c.jsx(t.code,{children:`arrowAlign`}),`, `,c.jsx(t.code,{children:`arrowStep`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`min`}),` и `,c.jsx(t.code,{children:`max`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Колбэк-геттер, возвращающий экземпляр `,c.jsx(t.code,{children:`FieldValueInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Необязательный колбэк-геттер, возвращающий экземпляр `,c.jsx(t.code,{children:`FieldTypeInclude`}),` (используется при `,c.jsx(t.code,{children:`arrow === 'auto'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldArrowInclude`}),` — Инициализированный экземпляр контроллера стрелок.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  FieldArrowInclude,
  FieldTypeInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

const props = { type: 'number', arrow: 'auto', step: 0.1, min: 0, max: 10 } as const
const value = new FieldValueInclude(props)
const type = new FieldTypeInclude(props)
const arrow = new FieldArrowInclude(props, () => value, () => type)
`})}),`
`,c.jsx(t.h3,{id:`геттеры-состояния-и-проверки-режима`,children:`Геттеры состояния и проверки режима`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если вычисленный режим стрелок равен `,c.jsx(t.code,{children:`'carousel'`}),` или `,c.jsx(t.code,{children:`'stepper'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get disabledPrevious(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если текущее числовое значение нельзя уменьшить ниже `,c.jsx(t.code,{children:`min`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get disabledNext(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если текущее числовое значение нельзя увеличить выше `,c.jsx(t.code,{children:`max`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCarousel(): boolean`}),` — Проверяет, является ли вычисленный режим стрелок `,c.jsx(t.code,{children:`'carousel'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStepper(): boolean`}),` — Проверяет, является ли вычисленный режим стрелок `,c.jsx(t.code,{children:`'stepper'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPrevious(value: number): boolean`}),` — Проверяет, что `,c.jsx(t.code,{children:`value`}),` строго больше `,c.jsx(t.code,{children:`min`}),` (или `,c.jsx(t.code,{children:`min`}),` не задан).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNext(value: number): boolean`}),` — Проверяет, что `,c.jsx(t.code,{children:`value`}),` строго меньше `,c.jsx(t.code,{children:`max`}),` (или `,c.jsx(t.code,{children:`max`}),` не задан).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): FieldArrowProps['arrow'] | undefined`}),` — Возвращает вычисленный режим стрелок (`,c.jsx(t.code,{children:`'stepper'`}),` при `,c.jsx(t.code,{children:`'auto'`}),` для `,c.jsx(t.code,{children:`'number'`}),` / `,c.jsx(t.code,{children:`'number-format'`}),`, иначе `,c.jsx(t.code,{children:`props.arrow`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`align(): FieldArrowProps['arrowAlign']`}),` — Возвращает заданное значение `,c.jsx(t.code,{children:`props.arrowAlign`}),` (`,c.jsx(t.code,{children:`'center' | 'right' | 'left' | undefined`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`пошаговое-изменение-и-управление-границами`,children:`Пошаговое изменение и управление границами`}),`
`,c.jsx(t.h4,{id:`previous`,children:c.jsx(t.code,{children:`previous`})}),`
`,c.jsxs(t.p,{children:[`Уменьшает текущее числовое значение на вычисленный положительный шаг (с нормализацией погрешности плавающей запятой) либо ограничивает его значением `,c.jsx(t.code,{children:`min`}),` через `,c.jsx(t.code,{children:`toMin()`}),` при достижении или превышении нижней границы.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`FieldArrowInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.previous()
`})}),`
`,c.jsx(t.h4,{id:`next`,children:c.jsx(t.code,{children:`next`})}),`
`,c.jsxs(t.p,{children:[`Увеличивает текущее числовое значение на вычисленный положительный шаг (с нормализацией погрешности плавающей запятой) либо ограничивает его значением `,c.jsx(t.code,{children:`max`}),` через `,c.jsx(t.code,{children:`toMax()`}),` при достижении или превышении верхней границы.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`FieldArrowInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.next()
`})}),`
`,c.jsx(t.h4,{id:`tomin`,children:c.jsx(t.code,{children:`toMin`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает значение поля равным `,c.jsx(t.code,{children:`min`}),`, если граница `,c.jsx(t.code,{children:`min`}),` задана и `,c.jsx(t.code,{children:`disabledPrevious`}),` равно `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`FieldArrowInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.toMin()
`})}),`
`,c.jsx(t.h4,{id:`tomax`,children:c.jsx(t.code,{children:`toMax`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает значение поля равным `,c.jsx(t.code,{children:`max`}),`, если граница `,c.jsx(t.code,{children:`max`}),` задана и `,c.jsx(t.code,{children:`disabledNext`}),` равно `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`FieldArrowInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.toMax()
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldarrowprops`,children:`FieldArrowProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrow?: 'auto' | 'carousel' | 'stepper' | 'none'`}),` — Режим отображения стрелок управления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrowStep?: NumberOrString`}),` — Отдельный шаг изменения для стрелок (имеет приоритет над `,c.jsx(t.code,{children:`step`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrowAlign?: 'center' | 'right' | 'left'`}),` — Горизонтальное выравнивание стрелок.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldstepprops`,children:`FieldStepProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step?: NumberOrString`}),` — Резервный шаг изменения, используемый при отсутствии или некорректности `,c.jsx(t.code,{children:`arrowStep`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: NumberOrString`}),` — Нижняя числовая граница.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: NumberOrString`}),` — Верхняя числовая граница.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldArrowInclude`}),` регистрируется в `,c.jsx(t.code,{children:`Input`}),` через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` и используется в `,c.jsx(t.code,{children:`FieldInclude`}),` для привязки `,c.jsx(t.code,{children:`arrowCarousel`}),`, `,c.jsx(t.code,{children:`arrowStepper`}),`, `,c.jsx(t.code,{children:`arrowAlign`}),`, `,c.jsx(t.code,{children:`disabledPrevious`}),`, `,c.jsx(t.code,{children:`disabledNext`}),` и обработчиков нажатий на стрелки:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldArrowInclude,
  FieldTypeInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    },
    arrow: {
      item: FieldArrowInclude,
      parameters: () => [
        this.props,
        () => this.i('value'),
        () => this.i('type')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};