/* UserState */
export interface UserState {
  userInfo: Account;
}

export interface Account {
  id: number;
  account: string;
  name: string;
  email: string;
  source: string;
  phoneNumber: string;
  jobFunction: string;
}

// export interface Account {
//   accountId: string;
//   username: string;
//   password: string;
//   mail: string,
//   phoneNumber: string;
//   function: string;
// }

/* MeunState */
export interface MeunState {
  menusList: Menu.MenuOptions[];
}

/* tabsMenuProps */
export interface TabsMenuProps {
  title: string;
  path: string;
  name: string;
  closable?: boolean;
}

/* TabsState */
export interface TabsState {
  tabsList: TabsMenuProps[];
}

/* KeepAliveState */
export interface KeepAliveState {
  keepAliveName: string[];
}
