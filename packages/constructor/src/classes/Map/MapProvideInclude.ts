import { getCurrentInstance, provide } from 'vue'

import { MAP_CONTEXT_KEY, type MapContext } from '../../types/mapTypes'

/**
 * Synchronously provides a MapContext object via Vue `provide` during component setup.
 * All callbacks delegate lazily to master Map subsystems.
 *
 * Синхронно предоставляет объект MapContext через Vue `provide` во время setup компонента.
 * Все колбэки лениво делегируют вызовы подсистемам главного Map.
 */
export class MapProvideInclude {
  /**
   * Constructor for MapProvideInclude.
   * Calls Vue `provide` synchronously when called inside a component setup context.
   *
   * Конструктор для MapProvideInclude.
   * Синхронно вызывает Vue `provide`, если выполняется внутри контекста setup компонента.
   * @param context map context object / объект контекста карты
   */
  constructor(
    protected readonly context: MapContext
  ) {
    if (getCurrentInstance()) {
      provide<MapContext>(MAP_CONTEXT_KEY, context)
    }
  }
}
