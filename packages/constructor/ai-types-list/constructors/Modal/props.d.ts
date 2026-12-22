// md5:49cd9c31eefb62ccc098cb006120fdb0 true
type ModalPropsToken = {
    imagePosition?: 'top' | 'left';
};
/** Basic properties for Modal component. @keywords modal props basic */
export type ModalPropsBasic<Window extends WindowPropsBasic = WindowPropsBasic, Bars extends BarsPropsBasic = BarsPropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = WindowPropsInclude<Window> & BarsPropsInclude<Bars> & ActionsPropsInclude<Actions> & ImagePropsInclude<Image> & ModelPropsOpen & {
    /** Whether the modal is open. @keywords modal open */
    open?: boolean;
};
export type ModalProps = ModalPropsBasic & ModalPropsToken;
/** Default values for Modal props. @keywords modal defaults */
export declare const defaultsModal: {
    imagePosition: string;
    barsBackHide: boolean;
};