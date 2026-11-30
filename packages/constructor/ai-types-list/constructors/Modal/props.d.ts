// md5:07f53b8d0ddc74af17378efe9c79369a true
export type ModalPropsToken = {
    imagePosition?: 'top' | 'left';
};
/** Base properties for Modal component combining window, bars, actions, image, and open state @keywords modal, props, basic */
export type ModalPropsBasic<Window extends WindowPropsBasic = WindowPropsBasic, Bars extends BarsPropsBasic = BarsPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = WindowPropsInclude<Window> & BarsPropsInclude<Bars> & ActionsPropsInclude<Actions> & ImagePropsInclude<Image> & ModelPropsOpen & {
    /** Whether the modal is open */
    open?: boolean;
};
export type ModalProps = ModalPropsBasic & ModalPropsToken;
/** Default property values for Modal component @keywords modal, defaults */
export declare const defaultsModal: {
    imagePosition: string;
    barsBackHide: boolean;
};