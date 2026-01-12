import {createApp} from "vue";
import App from "./App.vue";
import pinia from "@/store";
import router from "@/router";
import "@/router/permission";

import "@/styles/index.scss";
// Antd
import Antd from "ant-design-vue";
// import "ant-design-vue/dist/antd.css";
import * as Icons from "@ant-design/icons-vue";
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
// 子应用入口文件（通常是 main.js 或 index.js）
import {renderWithQiankun, qiankunWindow} from 'vite-plugin-qiankun/dist/helper'
import {accountHelperPlugin} from "@/plugin/accountHelper";

let app: any = null
dayjs.locale('zh-cn')

function render(props: any = {}) {
    const {container} = props

    // 修复：移除重复的 createApp
    app = createApp(App)

    // 注册icon组件
    Object.keys(Icons).forEach(key => {
        app.component(key, Icons[key as keyof typeof Icons]);
    });

    // 使用插件
    app.use(Antd);
    app.use(pinia);
    app.use(router);
    app.use(accountHelperPlugin)

    // 全局配置 ConfigProvider
    app.config.globalProperties.$antdConfig = {
        locale: zhCN
    }

    // 挂载到指定容器或默认 #app
    const mountEl = container ? container.querySelector('#app') : '#app'
    app.mount(mountEl)

    // 开发环境下禁用 HMR 的自动清理
    if (import.meta.hot) {
        import.meta.hot.accept()
        import.meta.hot.dispose(() => {
            // 避免 HMR 自动卸载导致的问题
        })
    }
}

function destroy() {
    if (app) {
        // 手动卸载应用
        app.unmount()
        app._container.innerHTML = ''
        app = null
    }
}

// 独立运行时
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
    render()
}

// 作为子应用运行时
renderWithQiankun({
    mount(props) {
        console.log('乾坤传递的props:', props)
        console.groupEnd()
        render(props)
    },
    bootstrap() {
        console.log('willow bootstrap')
    },
    unmount(props) {
        console.log('willow unmount', props)
        destroy()
    },
    update(props) {
        console.log('willow update', props)
    },
})