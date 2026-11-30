// md5:5a6d586938f94fa885684892bcd56a64 true
type ContainerPropsToken = {
    align?: 'left' | 'center' | 'right';
};
export type ContainerPropsBasic = AreaPropsInclude & {};
export type ContainerProps = ContainerPropsBasic & ContainerPropsToken;
/** Default property values for the container. @keywords container, defaults */
export declare const defaultsContainer: {
    align: string;
    area: string;
};