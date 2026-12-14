# 镜像与容器

## 先看区别

镜像（Image）是创建容器的只读模板。容器（Container）是从镜像创建的实例，有自己的运行状态和可写层。

## 常用命令

```bash
docker images
docker ps
docker ps -a
```

第一条列出镜像，第二条查看运行中的容器，第三条加上 all，包含已停止的容器。

## 怎样读输出

先看 NAMES 找容器，再看 IMAGE 确认版本。STATUS 显示 Exited 时，记下退出码，再用 docker logs 加容器名查看日志。
