/* Menu */
declare namespace Menu {
  interface MenuOptions {
    path: string;
    name: string;
    component?: string | (() => Promise<unknown>);
    redirect?: string;
    meta: MetaProps;
    children?: MenuOptions[];
  }
  interface MetaProps {
    icon: string;
    title: string;
    isFull: boolean;
    isAffix: boolean;
    isKeepAlive: boolean;
    isHide: boolean;
    selectedPath: string;
  }
}
