# pure-admin 微前端

## qiankun 框架

目录结构：

```
├── child
│   ├── app1
│   └── app2
└── main
```

### 配置

|               | mode | app1           | app2          |
| ------------- | ---- | -------------- | ------------- |
| vite base     | dev  | `/child1/app1` | `'/'`         |
| vite base     | prod | `/child1/app1` | `'/'`         |
| router base   | dev  | `/child1/app1` | -             |
| router base   | prod | `/child1/app1` | -             |
| router prefix | dev  | -              | `/child/app2` |
| router prefix | prod | -              | `/child/app2` |

### registerMicroApps 配置

|            | mode | app1                   | app2                   |
| ---------- | ---- | ---------------------- | ---------------------- |
| entry      | dev  | http://localhost:2292/ | http://localhost:5173/ |
| entry      | prod | `/child1/app1/`        | `/child/app2/`         |
| activeRule | dev  | `/child-app1`          | `/child-app2`          |
| activeRule | prod | `/child-app1`          | `/child-app2`          |

### 浏览器回退问题

- app1 使用 router base。有问题
- app2 不使用 router base。没问题

## nginx 配置

[主应用和微应用部署到同一个服务器（同一个 IP 和端口）](./nginx.conf)
