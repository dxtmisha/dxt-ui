// md5:d983a6a62602ceb7786749801f73cdfb true
type HeadroomPropsToken = {
    disappears?: boolean;
};

export type HeadroomPropsBasic = HeadroomPropsInclude & {
    tag?: string;
};

export type HeadroomProps = HeadroomPropsBasic & HeadroomPropsToken;

/** Default property values for the headroom component. @keywords headroom, defaults */
export declare const defaultsHeadroom: {
    tag: string;
    transformThreshold: number;
};