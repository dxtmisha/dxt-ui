// md5:76eba0b56eb336f614a061a0e6dfb622 true
/**
 * Reports a failed provider SDK import and throws `ErrorCenterError` with installation guidance.
 * @remarks Rethrows an incoming `ErrorCenterError` unchanged; never returns.
 * @keywords throwAiProviderImportError, provider SDK import error, ErrorCenterError, installation guidance, missing package, AI provider
 */
export declare function throwAiProviderImportError(packageName: string, error: unknown): never;