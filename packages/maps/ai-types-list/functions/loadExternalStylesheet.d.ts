// md5:298e47ca7fc779ad15813acf54d6898f true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Loads an external CSS stylesheet once in the browser with URL validation and timeout support; safe no-op during SSR. @keywords stylesheet load css external browser ssr timeout cache */
export declare function loadExternalStylesheet(url: string, options?: MapScriptLoadOptions, errorCenter?: ErrorCenterInstance): Promise<void>;
/** Clears the internal stylesheet load cache, useful in tests. @keywords reset cache stylesheet clear tests internal */
export declare function resetExternalStylesheetCache(): void;