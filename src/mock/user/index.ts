
const menus = [
    {
        name: "权限管理",
        path: "/permillow",
        redirect: "/permillow/appList",
        meta: {
            icon: "AppstoreOutlined",
            title: "权限管理",
            isFull: false,
            isKeepAlive: false
        }, children: [
            {
                name: "应用列表",
                path: "/permillow/appList",
                component: "/permillow/appList/index",
                meta: {
                    title: "应用列表",
                    icon: "unordered-list-outlined",
                    isFull: false,
                    isKeepAlive: false,
                    isHide: false,
                    isAffix: true
                }
            },
        ]
    }
];

export { menus };