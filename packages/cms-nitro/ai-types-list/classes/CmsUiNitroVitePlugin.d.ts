// md5:0666b9ac45df2d48343c1b907aba295a true
import type { Nitro } from 'nitro/types';
/** Vite plugin mounting the CMS Nitro module, runtimeConfig.cms, catch-all handler route, and runtime plugin. @keywords cms nitro vite plugin module runtimeConfig */
export declare class CmsUiNitroVitePlugin extends CmsNitroBasePathAbstract {
    /** Creates a CMS Nitro Vite plugin instance with optional configuration. @keywords constructor options config */
    constructor(options?: CmsNitroVitePluginOptions);
    /** Builds the Vite plugin descriptor with the integrated Nitro module hook. @keywords init vite plugin nitro hook */
    init(): CmsNitroVitePlugin;
    /** Configures Nitro runtime options and registers the CMS API route handler and runtime plugin. @keywords setup nitro runtime handler plugin */
    setup(nitro: Nitro): this;
}