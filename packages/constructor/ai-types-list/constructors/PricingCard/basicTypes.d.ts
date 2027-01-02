// md5:bf6fc7092e517c821bd0247f8936c0af true
export type PricingCardFeature = {
    /** Feature label text. */
    label: string;
    /** Whether the plan includes the feature; defaults to `true`. */
    included?: boolean;
};
/** Feature of a plan or just its label text. */
export type PricingCardFeatureValue = string | PricingCardFeature;
/** Feature item prepared for rendering, including its index position. */
export type PricingCardFeatureItem = Required<PricingCardFeature> & {
    /** Position in the list. */
    index: number;
};