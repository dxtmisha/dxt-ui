// md5:e693888ab27fa0c8ce80b6aab614e2d2 true
type BulletPropsToken = {};
/** Base props for Bullet component, including item, skeleton, raw HTML, and sanitization options. */
export type BulletPropsBasic<BulletItem extends BulletItemPropsBasic = BulletItemPropsBasic> = BulletItemPropsInclude<BulletItem> & SkeletonPropsInclude & {
    /** Raw HTML list markup (`<li>...</li>`) rendered with injected BulletItem classes. */
    html?: string;
    /** Enables XSS sanitization for raw `html` markup; disabled by default. */
    sanitizeHtml?: boolean;
};
export type BulletProps = BulletPropsBasic & BulletPropsToken;
/** Default values for Bullet props. */
export declare const defaultsBullet: BulletProps;