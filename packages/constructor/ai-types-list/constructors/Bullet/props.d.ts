// md5:41809aaa71e4ef5704d1ae520dc23ae3 true
export type BulletPropsToken = {};

/** Base properties for Bullet component. @keywords bullet, properties */
export type BulletPropsBasic<BulletItem extends BulletItemPropsBasic = BulletItemPropsBasic> = BulletItemPropsInclude<BulletItem> & SkeletonPropsInclude & {
    /** Raw HTML list markup (`<li>...</li>`) rendered with sanitized attributes and BulletItem classes. */
    html?: string;
};

export type BulletProps = BulletPropsBasic & BulletPropsToken;

/** Default property values for Bullet component. @keywords bullet, defaults */
export declare const defaultsBullet: BulletProps;