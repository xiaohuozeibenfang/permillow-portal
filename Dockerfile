# 第一阶段：使用 Node 镜像打包 Vue 3 项目
FROM mirror.autoai.lifan.com/infra-base/node:22 as builder

# 设置工作目录
WORKDIR /app

# 设置 npm 镜像源为阿里镜像源
RUN npm config set registry https://registry.npmmirror.com

# 复制 package.json 和 package-lock.json
COPY package*.json ./

# 安装项目依赖
RUN npm install

# 复制项目文件到工作目录
COPY . .

ARG ENV

# 构建项目
RUN npm run build:${ENV}


# 第二阶段：使用 Nginx 镜像部署打包好的项目
FROM mirror.autoai.lifan.com/infra-base/nginx:1.27.3

# 删除 Nginx 默认的静态文件
RUN rm -rf /usr/share/nginx/html/*

# 复制构建好的文件到 Nginx 的默认静态文件目录
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制自定义的 Nginx 配置文件
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露端口
EXPOSE 80

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]