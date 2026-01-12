const menus = [
    {
        name: "权限管理",
        path: "/permissionManage",
        redirect: "/permissionManage/appList",
        meta: {
            icon: "AppstoreOutlined",
            title: "权限管理",
            isFull: false,
            isKeepAlive: false
        }, children: [
            {
                name: "应用列表",
                path: "/permissionManage/appList",
                component: "/permillow/permissionManage/appList/index",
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

export {menus};