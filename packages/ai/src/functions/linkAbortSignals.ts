/**
 * Linked `AbortController` and listener cleanup handle /
 * Связанный `AbortController` и функция очистки слушателей
 */
export type AiLinkedAbortController = {
  /** Target abort controller aborted whenever any source signal aborts / Контроллер отмены, срабатывающий при отмене любого исходного сигнала */
  controller: AbortController

  /** Detaches all registered `abort` listeners from source signals / Снимает все слушатели события `abort` с исходных сигналов */
  cleanup: () => void
}

/**
 * Links one or more optional `AbortSignal`s to an `AbortController` so aborting any source signal
 * immediately aborts the controller with the same reason.
 * Returns the controller and a `cleanup()` callback to detach listeners and prevent memory leaks.
 *
 * Связывает один или несколько опциональных `AbortSignal` с `AbortController`, чтобы отмена любого исходного сигнала
 * немедленно прерывала контроллер с той же причиной.
 * Возвращает контроллер и функцию `cleanup()` для снятия слушателей и предотвращения утечек памяти.
 * @param signals source abort signals to observe / исходные сигналы отмены для отслеживания
 * @param controller optional existing controller to link into / опциональный существующий контроллер
 * @returns linked controller and cleanup callback / связанный контроллер и функция очистки
 */
export function linkAbortSignals(
  signals: ReadonlyArray<AbortSignal | null | undefined>,
  controller: AbortController = new AbortController()
): AiLinkedAbortController {
  if (controller.signal.aborted || signals.length === 0) {
    return {
      controller,
      cleanup: () => {}
    }
  }

  const uniqueSignals = new Set<AbortSignal>()

  for (const signal of signals) {
    if (!signal || signal === controller.signal) {
      continue
    }

    if (signal.aborted) {
      controller.abort(signal.reason)

      return {
        controller,
        cleanup: () => {}
      }
    }

    uniqueSignals.add(signal)
  }

  if (uniqueSignals.size === 0) {
    return {
      controller,
      cleanup: () => {}
    }
  }

  const listeners: Array<{ signal: AbortSignal, handler: () => void }> = []

  const cleanup = (): void => {
    if (listeners.length === 0) {
      return
    }

    for (const { signal, handler } of listeners) {
      signal.removeEventListener('abort', handler)
    }

    listeners.length = 0
  }

  for (const signal of uniqueSignals) {
    const handler = (): void => {
      cleanup()

      if (!controller.signal.aborted) {
        controller.abort(signal.reason)
      }
    }

    signal.addEventListener('abort', handler, { once: true })
    listeners.push({ signal, handler })
  }

  return {
    controller,
    cleanup
  }
}
