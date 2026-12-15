import type {
  AiCliCallOptions,
  AiCliGenerateResult,
  AiCliLanguageModel,
  AiCliStreamResult
} from '../../types/aiCliTypes'
import type { AiProviderFactory } from '../../types/aiTypes'
import type { AiCliConfig } from './AiCli/AiCliConfig'
import { AiCliGenerate } from './AiCli/AiCliGenerate'
import type { AiCliParser } from './AiCli/AiCliParser'
import { AiCliProcess } from './AiCli/AiCliProcess'
import { AiCliPrompt } from './AiCli/AiCliPrompt'
import { AiCliStream } from './AiCli/AiCliStream'

/** Supported HTTP(S) URL patterns forwarded directly to prompt serialization without SDK pre-download / Шаблоны HTTP(S) URL, передаваемые напрямую без предварительного скачивания SDK */
const CLI_SUPPORTED_URLS: AiCliLanguageModel['supportedUrls'] = {
  '*/*': [/^https?:\/\//i]
}

/**
 * Abstract provider orchestrator integrating a CLI executable with the Vercel AI SDK v4 (`LanguageModel`).
 * Composes configuration, prompt serialization, child process lifecycle, parsing, generation, and streaming lazily.
 *
 * Абстрактный оркестратор провайдера для интеграции CLI с Vercel AI SDK v4 (`LanguageModel`).
 * Лениво объединяет конфигурацию, сериализацию prompt, управление дочерним процессом, парсинг, генерацию и потоковый вывод.
 */
export abstract class AiCli<
  TConfig extends AiCliConfig = AiCliConfig,
  TParser extends AiCliParser = AiCliParser
> {
  /** CLI prompt serializer (lazily initialized) / Сериализатор prompt для CLI (ленивая инициализация) */
  protected prompt?: AiCliPrompt

  /** CLI process lifecycle manager (lazily initialized) / Менеджер жизненного цикла процесса CLI (ленивая инициализация) */
  protected processManager?: AiCliProcess

  /** CLI output parser (lazily initialized) / Парсер вывода CLI (ленивая инициализация) */
  protected parser?: TParser

  /** Non-streaming CLI executor (lazily initialized) / Исполнитель непотоковой генерации CLI (ленивая инициализация) */
  protected generator?: AiCliGenerate

  /** Streaming CLI executor (lazily initialized) / Исполнитель потоковой генерации CLI (ленивая инициализация) */
  protected streamer?: AiCliStream

  /**
   * Constructor initializes CLI orchestrator with a provider-specific configuration manager.
   *
   * Конструктор инициализирует оркестратор CLI с менеджером конфигурации конкретного провайдера.
   * @param config CLI configuration manager / менеджер конфигурации CLI
   */
  constructor(protected readonly config: TConfig) {
  }

  /**
   * Returns the CLI configuration manager instance.
   *
   * Возвращает экземпляр менеджера конфигурации CLI.
   * @returns CLI configuration manager / менеджер конфигурации CLI
   */
  getConfig(): TConfig {
    return this.config
  }

  /**
   * Lazily initializes and returns the `AiCliGenerate` executor instance.
   *
   * Лениво инициализирует и возвращает исполнитель непотоковой генерации `AiCliGenerate`.
   * @returns generate executor instance / экземпляр исполнителя генерации
   */
  getGenerator(): AiCliGenerate {
    if (!this.generator) {
      this.generator = new AiCliGenerate(
        this.getPrompt(),
        this.getProcessManager(),
        this.getParser(),
        this.config.getDescriptor()
      )
    }

    return this.generator
  }

  /**
   * Lazily initializes and returns the CLI output parser instance.
   *
   * Лениво инициализирует и возвращает экземпляр парсера вывода CLI.
   * @returns output parser instance / экземпляр парсера вывода
   */
  getParser(): TParser {
    if (!this.parser) {
      this.parser = this.createParser()
    }

    return this.parser
  }

  /**
   * Lazily initializes and returns the `AiCliProcess` manager instance.
   *
   * Лениво инициализирует и возвращает менеджер процессов `AiCliProcess`.
   * @returns process manager instance / экземпляр менеджера процессов
   */
  getProcessManager(): AiCliProcess {
    if (!this.processManager) {
      this.processManager = new AiCliProcess(this.config)
    }

    return this.processManager
  }

  /**
   * Lazily initializes and returns the `AiCliPrompt` serializer instance.
   *
   * Лениво инициализирует и возвращает сериализатор `AiCliPrompt`.
   * @returns prompt serializer instance / экземпляр сериализатора prompt
   */
  getPrompt(): AiCliPrompt {
    if (!this.prompt) {
      this.prompt = new AiCliPrompt()
    }

    return this.prompt
  }

  /**
   * Lazily initializes and returns the `AiCliStream` executor instance.
   *
   * Лениво инициализирует и возвращает исполнитель потоковой генерации `AiCliStream`.
   * @returns stream executor instance / экземпляр исполнителя потокового вывода
   */
  getStreamer(): AiCliStream {
    if (!this.streamer) {
      this.streamer = new AiCliStream(
        this.getPrompt(),
        this.getProcessManager(),
        this.getParser(),
        this.config.getDescriptor()
      )
    }

    return this.streamer
  }

  /**
   * Lazily ensures `node:child_process` is available and returns a Vercel AI SDK provider factory function.
   *
   * Лениво проверяет доступность `node:child_process` и возвращает функцию-фабрику провайдера Vercel AI SDK.
   * @returns CLI provider factory / фабрика CLI-провайдера
   */
  async createFactory(): Promise<AiProviderFactory> {
    await this.getProcessManager().ensureSpawn()

    return (modelId: string): AiCliLanguageModel => this.createModel(modelId)
  }

  /**
   * Creates a Vercel AI SDK v4 compatible `LanguageModel` bound to the specified model identifier.
   *
   * Создаёт совместимую с Vercel AI SDK v4 модель `LanguageModel`, привязанную к указанному идентификатору модели.
   * @param modelId model identifier (optional; defaults to CLI default model) / идентификатор модели (опционально; по умолчанию модель CLI)
   * @returns language model instance / экземпляр языковой модели
   */
  createModel(modelId: string = ''): AiCliLanguageModel {
    const resolvedModelId = modelId.trim()
    const displayModelId = resolvedModelId || 'default'

    return {
      specificationVersion: 'v4',
      provider: this.config.getDescriptor().providerId,
      modelId: displayModelId,
      supportedUrls: CLI_SUPPORTED_URLS,
      doGenerate: (callOptions: AiCliCallOptions): Promise<AiCliGenerateResult> =>
        this.getGenerator().execute(resolvedModelId, displayModelId, callOptions),
      doStream: (callOptions: AiCliCallOptions): Promise<AiCliStreamResult> =>
        this.getStreamer().execute(resolvedModelId, displayModelId, callOptions)
    }
  }

  /**
   * Creates the provider-specific output parser instance.
   *
   * Создаёт экземпляр парсера вывода для конкретного CLI-провайдера.
   * @returns output parser instance / экземпляр парсера вывода
   */
  protected abstract createParser(): TParser
}
