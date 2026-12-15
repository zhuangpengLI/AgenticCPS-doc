---
title: Docker Compose 部署
description: 从构建产物、归集 SQL 到配置环境和检查服务，部署后台与可选的会员商城 H5。
---

# Docker Compose 部署 {#🐳-docker-compose-从零一键部署}

AgenticCPS 提供**可移植离线归集部署方案**：源码机器负责编译并归集产物，目标生产服务器**只需安装 Docker 与 Docker Compose v2**，上传整份 `backend/script/docker` 目录即可一键拉起 MySQL 8、Redis 6、`qiji-server` 后端与 Nginx 管理端/移动端 H5。

---

## 1. 环境与硬件要求

| 节点 | 要求 |
| :--- | :--- |
| **源码打包机** | JDK 25、Maven 3.9+、Node.js 22+、pnpm 10+（如需同时打包商城 H5，另需 HBuilderX CLI） |
| **目标部署服务器** | Docker Engine + Docker Compose v2（`docker compose version` 正常），**最低 2 核 4G 内存、20G 可用磁盘**（生产推荐 4 核 8G 以上） |

---

## 2. 在源码机打包并归集部署目录

Linux / macOS / Git Bash：

```bash
cd backend/script/docker
bash build-package.sh
```

Windows PowerShell：

```powershell
cd backend/script/docker
./build-package.ps1
```

脚本默认按顺序执行 5 项工作：
1. 编译打包后端并复制到 `backend/qiji-server.jar`。
2. 以同源 `/admin-api` 模式构建 `admin-vue3` 并复制到 `frontend/dist/`。
3. 可选调用 HBuilderX CLI 发行 `mall-uniapp` H5 到 `frontend/mall-h5/`。
4. 归集基础库、Quartz、CPS 全量库与 AI 初始化 SQL 到 `mysql/init/`。
5. 校验 `docker-compose.yml` 语法完整性。

### 按需单独打包（日常增量更新更省时）

| 场景 | PowerShell 命令 | Bash 命令 |
| :--- | :--- | :--- |
| 仅打包后端 | `.\build-package.ps1 -Backend` | `bash build-package.sh --backend` |
| 仅打包管理前端 | `.\build-package.ps1 -Frontend` | `bash build-package.sh --frontend` |
| 仅打包移动端 H5 | `.\build-package.ps1 -Mobile` | `bash build-package.sh --mobile` |
| 跳过编译仅归集制品 | 追加 `-SkipBuild` | 追加 `--skip-build` |

打包完成后，确认 `backend/script/docker/` 包含以下关键结构再上传：

```text
backend/script/docker/
├── backend/qiji-server.jar
├── frontend/dist/index.html
├── frontend/mall-h5/index.html      # 打包移动端 H5 后生成
├── mysql/init/00-ruoyi-vue-pro.sql
├── mysql/init/05-quartz.sql
├── mysql/init/10-cps-all.sql
├── mysql/init/15-ai-all.sql
├── docker-compose.yml
├── docker.env
└── deploy.sh
```

---

## 3. 修改 `docker.env` 强密码与端口

编辑 `backend/script/docker/docker.env`，**务必替换所有 `ChangeMe_` 默认密码**：

```dotenv
ADMIN_HOST_PORT=8080
SERVER_HOST_PORT=48080
MYSQL_HOST_PORT=3306
REDIS_HOST_PORT=6379

MYSQL_DATABASE=ruoyi-vue-pro
MYSQL_ROOT_PASSWORD=请替换为高强度Root密码
MYSQL_USER=qiji
MYSQL_PASSWORD=请替换为应用账号强密码

REDIS_USERNAME=default
REDIS_PASSWORD=请替换为Redis强密码
SPRING_PROFILES_ACTIVE=prod
```

::: tip 单源凭据注入机制
MySQL 容器与后端 Java 数据源共用 `MYSQL_USER` / `MYSQL_PASSWORD`，Redis 容器与 Spring Data Redis 共用 `REDIS_USERNAME` / `REDIS_PASSWORD`，有效避免凭据漂移导致的启动失败。
:::

---

## 4. 上传目录并一键启动

将整个 `backend/script/docker` 目录上传至服务器（如 `/opt/agentic-cps/docker`）：

```bash
ssh root@your-server 'mkdir -p /opt/agentic-cps'
scp -r backend/script/docker root@your-server:/opt/agentic-cps/
```

登录服务器执行一键部署：

```bash
cd /opt/agentic-cps/docker
bash deploy.sh
```

### 日常运维快捷指令

```bash
# 查看各容器健康状态与端口映射
bash deploy.sh status

# 查看全量日志或仅查看后端日志
bash deploy.sh logs
bash deploy.sh logs server

# 停止并回收容器（数据卷保留）
bash deploy.sh down
```

启动完成后，默认通过 `http://<服务器IP>:8080` 访问管理后台（前端 Nginx 已自动代理 `/admin-api` 至容器内 `qiji-server:48080`），移动端 H5 通过对应 `/h5/` 路径访问。

## 5. 验收部署结果

1. 核对服务状态与后端启动日志。首次启动时数据库需要完成初始化，已有数据卷请先核实版本。
2. 用浏览器打开后台，确认登录页及静态资源正常。若已打包商城，再访问 `/h5/` 验证首页。
3. 如果页面空白，先核对前端归集目录和代理路径。数据库无法连接时查看[常见排错](/deploy/faq)，避免直接删除数据卷。
4. 进入[平台配置中心](/platforms/onboarding-center)，完成第一个通道的授权验证。
