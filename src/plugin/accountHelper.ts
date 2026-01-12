import {Plugin, ref} from 'vue'
import axios from 'axios'
import {useUserStore} from "@/store/modules/user";
import { cacheManager } from '@/utils/cacheManager'

export const ACCOUNT_HELPER_KEY = Symbol('accountHelper')

interface AccountHelper {
    getAccountList: () => []
    getAccountLabel: (account: string) => string
    readonly accountList: object[]
}

export const accountHelperPlugin: Plugin = {
    install(app, options) {
        let userStore = useUserStore()

        const accountList = ref([])
        const lastFetchTime = ref<number | null>(null)

        // 缓存键
        const CACHE_KEY = 'accountListCache'

        // 从缓存加载数据
        const loadAccountListFromCache = () => {
            const cached = cacheManager.get<[]>(CACHE_KEY)
            if (cached) {
                accountList.value = cached
                return true
            }
            return false
        }


        // 获取用户列表
        const fetchAccounts = async (force = false) => {
            if (!force && loadAccountListFromCache() && accountList.value.length!=0) {
                return
            }
            try {
                axios.get(`${import.meta.env.VITE_PERMILLOW_BASE}/account/getAllAccount`,{
                    headers: {
                        'Authorization': userStore.getAccessToken(),
                        'X-Requested-With': 'XMLHttpRequest',
                    }
                }).then(res=>{
                    accountList.value = res.data.data
                    cacheManager.set(CACHE_KEY, accountList.value, 5 * 60 * 1000)
                }).catch(err=>{
                    throw err
                })
                lastFetchTime.value = Date.now()
            } catch (err) {
                console.error('Failed to fetch users:', err)
                throw err // 抛出错误以便调用者处理
            } finally {
            }
        }

        const getAccountLabel = (account) => {
            if(!account){
                return '-';
            }
            const item = accountList.value?.find(item => item.account == account);
            if (item) {
                return item.name + '(' + item.account + ')';
            }else{
                return account;
            }
        }

        const getAccountList = () => {
            return accountList.value;
        }

        // 创建帮助对象
        const helper: AccountHelper = {
            getAccountList,
            getAccountLabel,
        }

        // 提供帮助方法
        app.provide(ACCOUNT_HELPER_KEY, helper)

        // 作为全局属性提供
        app.config.globalProperties.$accountHelper = helper

        // 初始化时自动获取用户数据（可选）
        fetchAccounts().catch(err => {
            console.error('Initial account fetch failed:', err)
        })
    }
}