// md5:485201159fa7b269573402c907105bb5 true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';

/** Loads an external JavaScript file once with URL validation, timeout and nonce support; failed loads are evicted from cache so callers can retry. @keywords loadExternalScript script loader dynamic script nonce timeout retry cache */
export declare function loadExternalScript(url: string, options?: MapScriptLoadOptions, errorCenter?: ErrorCenterInstance): Promise<void>;

/** Clears the internal external-script load cache, primarily for tests. @keywords resetExternalScriptCache clear cache script loader test */
export declare function resetExternalScriptCache(): void;