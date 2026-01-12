import {useUserStore} from "@/store/modules/user";

const ADMIN_ACCOUNTS: string[] = [
    '0060524',
    '0060523',
    '0060522',
    '0060644',
    '0060369',
    '0060402'
];

export const currentUserIsAdmin = (): boolean => {
    const userStore = useUserStore();
    const currentAccount = userStore.getUserInfo()?.account;
    if (!currentAccount) return false;

    return ADMIN_ACCOUNTS.includes(String(currentAccount).trim());
};