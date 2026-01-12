import { ref, watch } from 'vue';

/**
 * URL 参数管理组合式函数
 * 提供添加、删除、修改 URL 参数的功能，不会触发页面刷新
 */
export function useUrlParams() {
    // 当前 URL 参数的响应式引用
    const urlParams = ref(new URLSearchParams(window.location.search));

    // 监听 URL 变化，更新 urlParams
    const setupUrlListener = () => {
        const handleUrlChange = () => {
            urlParams.value = new URLSearchParams(window.location.search);
        };

        // 监听 popstate 事件（浏览器前进/后退）
        window.addEventListener('popstate', handleUrlChange);

        // 返回清理函数
        return () => {
            window.removeEventListener('popstate', handleUrlChange);
        };
    };

    // 添加或修改参数
    const setParam = (key: string, value: string | number | boolean) => {
        const params = new URLSearchParams(urlParams.value);
        params.set(key, String(value));
        updateUrl(params);
    };

    // 删除参数
    const removeParam = (key: string) => {
        const params = new URLSearchParams(urlParams.value);
        params.delete(key);
        updateUrl(params);
    };

    // 批量设置参数
    const setParams = (paramsObj: Record<string, string | number | boolean>) => {
        const params = new URLSearchParams(urlParams.value);
        Object.entries(paramsObj).forEach(([key, value]) => {
            params.set(key, String(value));
        });
        updateUrl(params);
    };

    // 批量删除参数
    const removeParams = (keys: string[]) => {
        const params = new URLSearchParams(urlParams.value);
        keys.forEach(key => {
            params.delete(key);
        });
        updateUrl(params);
    };

    // 获取参数值
    const getParam = (key: string) => {
        return urlParams.value.get(key);
    };

    // 获取所有参数
    const getAllParams = () => {
        const params: Record<string, string> = {};
        urlParams.value.forEach((value, key) => {
            params[key] = value;
        });
        return params;
    };

    // 更新 URL 但不刷新页面
    const updateUrl = (params: URLSearchParams) => {
        const newUrl = `${window.location.pathname}?${params.toString()}`;
        window.history.pushState({}, '', newUrl);
        urlParams.value = params;
    };

    // 初始化监听器
    const cleanup = setupUrlListener();

    // 组件卸载时清理
    // watch(urlParams, (newParams) => {
    //     // 可以在这里添加其他逻辑，例如发送分析数据
    //     console.log('URL 参数已更新:', Object.fromEntries(newParams.entries()));
    // }, { immediate: true });

    return {
        urlParams,
        setParam,
        removeParam,
        setParams,
        removeParams,
        getParam,
        getAllParams,
    };
}