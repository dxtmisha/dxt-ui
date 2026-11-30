// md5:3da04cacc88b6cd902eb9110b607173a true
import type { EffectScope } from 'vue';
/** Abstract base class for dependencies with synchronous component lifecycle callbacks. @keywords lifecycle, design, mount, unmount */
export declare abstract class DesignLifecycleAbstract {
    /** Optional synchronous mount callback receiving the active Vue effect scope. @keywords onMounted, mount, effect-scope */
    readonly onMounted?: (scope?: EffectScope) => void;
    /** Optional synchronous cleanup callback receiving the Vue effect scope. @keywords onUnmounted, unmount, cleanup, effect-scope */
    readonly onUnmounted?: (scope?: EffectScope) => void;
}