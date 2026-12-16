// md5:17a24858c67f2061ebd127ab3d8a40a7 true
import type { ChildProcess, spawn as nodeSpawn } from 'node:child_process';
/** Manages spawning, cancellation, timeout handling, and termination of CLI child processes. @keywords cli, process, spawn, timeout, abort, terminate */
export declare class AiCliProcess {
    /** Binds the process manager to a CLI configuration instance. @keywords constructor, cli, config */
    constructor(config: AiCliConfig);
    /** Throws and reports an abort error via ErrorCenter if abortSignal is already aborted. @keywords abort, signal, error, assert, cancellation */
    assertNotAborted(abortSignal?: AbortSignal): void;
    /** Creates a descriptive Error when a CLI process exits with a non-zero status. @keywords exit, error, stderr, stdout, status */
    createExitError(exitCode?: number | null, stderrText?: string, stdoutText?: string): Error;
    /** Lazily loads and caches spawn from node:child_process, deduplicating concurrent calls. @keywords spawn, lazy-load, cache, child_process */
    ensureSpawn(): Promise<typeof nodeSpawn>;
    /** Reports a child process spawn or runtime error via ErrorCenter. @keywords error, report, child_process, ErrorCenter */
    reportProcessError(error: unknown): void;
    /** Spawns the CLI process with abortSignal and timeoutMs hooks; requires ensureSpawn() first. @keywords spawn, cli, process, abort, timeout, model, prompt */
    spawn(outputFormat: AiCliOutputFormat, modelId: string, promptText: string, abortSignal?: AbortSignal, onCancel?: (error: unknown) => void): AiCliSpawnedProcess;
    /** Gracefully terminates a running child process. @keywords terminate, kill, child_process, cleanup */
    terminate(childProcess: ChildProcess): void;
}