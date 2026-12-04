# 余焘晟 · 个人主页（TaoshengYu-git.github.io）

> 在线地址：**https://taoshengyu-git.github.io/index.html**

《计算机基础》课程设计作业 · 个人网页，共 6 个页面，纯手写 HTML / CSS / JavaScript，无框架、无外部素材。

## 页面一览

| 文件 | 页面 | 说明 |
| --- | --- | --- |
| `index.html` | 首页 | 个人信息、兴趣、学习计划、站内导航 |
| `web/destinations.html` | 目的地 | 四座城市的图文卡片 |
| `web/notes.html` | 手记 | 三篇短游记 |
| `web/gallery.html` | 相册 | 灯箱浏览、三列 / 四列切换 |
| `web/about.html` | 关于 | 网站的制作过程与技术说明 |
| `web/contact.html` | 留言 | 表单前端校验演示、联系方式 |

样式在 `web/style.css`，交互脚本在 `web/main.js`，插画在 `image/`（由 Python 生成，22 张）。
所有页面间跳转与图片引用均为相对路径，整个文件夹放到哪里都能直接打开。

## 本地预览

双击 `index.html` 即可，或在文件夹里执行：

```powershell
Start-Process index.html
```

## 发布到 GitHub Pages（不用装 Git，网页操作即可）

1. 登录 GitHub，右上角 `+` → **New repository**。
2. 仓库名必须填 **`TaoshengYu-git.github.io`**（和用户名一致，网页才会是根域名地址），选 **Public**，不要勾选任何初始化文件，点 **Create repository**。
3. 进入新仓库，点 **uploading an existing file**（或 `Add file` → `Upload files`）。
4. 把本文件夹里的 `index.html`、`web` 文件夹、`image` 文件夹、`.nojekyll`、`README.md` **一起拖进去**（注意：拖的是里面的内容，不要拖外层文件夹），点 **Commit changes**。
5. 仓库 **Settings** → 左侧 **Pages** → Source 选 **Deploy from a branch** → Branch 选 **main**、目录选 **/ (root)** → **Save**。
6. 等 1 分钟左右刷新，页面上方会显示 `Your site is live at https://taoshengyu-git.github.io/`。

最终主页网址：**https://taoshengyu-git.github.io/index.html**

## 作业提交清单

- `U202615174_余焘晟.zip` —— 整个网页文件夹打包，上传微助教。
- `U202615174_余焘晟.url` —— 内容为上面的主页网址，随作业一起提交。

## 备注

- 站内图片全部由 `Pillow` 程序绘制，未使用网络素材，不涉及版权问题。
- 留言表单只做前端校验演示，不向服务器发送数据。
- 页面在窄屏（< 720px）下自动折叠导航、改为单列，手机可直接浏览。
