import { getCurrentInstance, provide } from 'vue'

import { CHART_CONTEXT_KEY, type ChartContext } from '../../types/chartTypes'

/**
 * Synchronously provides a ChartContext object via Vue `provide` during component setup.
 * Following the FormProvide pattern, all callbacks delegate lazily to master Chart subsystems.
 *
 * Синхронно предоставляет объект ChartContext через Vue `provide` во время setup компонента.
 * По аналогии с FormProvide все колбэки лениво делегируют вызовы подсистемам главного Chart.
 */
export class ChartProvideInclude {
  /**
   * Constructor for ChartProvideInclude.
   * Calls Vue `provide` synchronously when called inside a component setup context.
   *
   * Конструктор для ChartProvideInclude.
   * Синхронно вызывает Vue `provide`, если выполняется внутри контекста setup компонента.
   * @param context chart context factory or object / фабрика или объект контекста графика
   */
  constructor(
    protected readonly context: ChartContext
  ) {
    if (getCurrentInstance()) {
      provide<ChartContext>(CHART_CONTEXT_KEY, context)
    }
  }
}
