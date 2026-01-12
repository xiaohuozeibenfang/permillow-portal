interface CacheItem<T> {
    data: T
    timestamp: number
    expiresIn: number // 毫秒
}

class CacheManager {

    // 设置缓存
    set<T>(key: string, data: T, expiresIn: number = -1, storageType: 'session' | 'local' = 'local') {
        const cacheItem: CacheItem<T> = {
            data,
            timestamp: Date.now(),
            expiresIn
        }

        try {
            const storage = storageType === 'session' ? sessionStorage : localStorage
            storage.setItem(key, JSON.stringify(cacheItem))
        } catch (e) {
            console.warn(`Failed to set ${storageType}Storage cache`, e)
        }
    }

    // 获取缓存
    get<T>(key: string, storageType: 'session' | 'local' = 'local'): T | null {
        try {
            const storage = storageType === 'session' ? sessionStorage : localStorage
            const cached = storage.getItem(key)
            if (cached) {
                const cacheItem: CacheItem<T> = JSON.parse(cached)
                if (!this.isExpired(cacheItem)) {
                    return cacheItem.data
                }
                // 清除过期缓存
                storage.removeItem(key)
            }
        } catch (e) {
            console.warn(`Failed to get ${storageType}Storage cache`, e)
        }
        return null
    }

    // 清除缓存
    clear(key: string, storageType: 'session' | 'local' = 'local') {
        const storage = storageType === 'session' ? sessionStorage : localStorage
        storage.removeItem(key)
    }

    // 检查是否过期
    private isExpired(cacheItem: CacheItem<any>): boolean {
        if(cacheItem.expiresIn == -1){
            return false
        }
        return Date.now() > cacheItem.timestamp + cacheItem.expiresIn
    }
}

export const cacheManager = new CacheManager()