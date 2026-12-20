# XiZYZ.github.io

朱砚舟（Yan Zhou ZHU）的个人主页，由 GitHub Pages 托管。About Me 页面嵌入了 3D 场景 Island。

- 线上地址：<https://xizyz.github.io/>
- 仓库地址：<https://github.com/XiZYZ/XiZYZ.github.io>

## 站点构成

| 路径 | 说明 |
| --- | --- |
| `index.html` | 首页：联系方式、学术经历、研究兴趣、代表性成果 |
| `publications.html` | 学术成果完整列表（条目由 `assets/papers.js` 渲染） |
| `about.html` | About Me 页面，通过 iframe 嵌入 Island，加载时显示纯色背景和进度提示 |
| `island/` | Island 的发布文件（由独立构建生成，整体替换即可） |
| `assets/` | 样式与脚本：`style.css`、`about.css`、`site.js`、`about.js`、`papers.js` |
| `.nojekyll` | 让 GitHub Pages 跳过 Jekyll，按原样发布文件 |

站点是静态网页，直接编辑 HTML、CSS 和 JS 即可，无需安装依赖或打包。`island/` 是 Island 的发布文件，更新时整体替换该文件夹。

## 本地预览

浏览器可能限制通过 `file://` 打开的页面访问 iframe。请在仓库根目录启动本地服务器。

```powershell
python -m http.server 8000
```

然后打开 <http://localhost:8000/>。首页、学术成果和 About Me 分别对应 `/`、`/publications.html` 和 `/about.html`。

## 发布到 GitHub Pages

仓库名 `XiZYZ.github.io` 对应用户站，站点直接发布在域名根路径 `https://xizyz.github.io/`。

1. 将本地 `main` 推送到 GitHub（本地提交完成后）：

   ```powershell
   git push -u origin main
   ```

2. 打开仓库的 **Settings → Pages**，在 **Build and deployment** 下：
   - **Source** 选 `Deploy from a branch`
   - **Branch** 选 `main`，目录选 `/ (root)`，点击 **Save**
3. 等待 Actions 里的 `pages build and deployment` 运行完成（通常一两分钟），访问 <https://xizyz.github.io/>。

之后每次推送更新 `main`，Pages 都会自动重新发布站点。请确保仓库公开。

## 日常更新提示

- 修改 CSS / JS 后，把引用它的 HTML 里的 `?v=N` 版本号加一（见各页面的 `<link>` / `<script>`），避免访客继续用旧缓存。
- 增删论文改 `assets/papers.js`。
- 首次打开 About Me 时，Island 需要一些时间加载。建议在桌面浏览器中查看。

## 素材署名与许可

Island 包含第三方角色模型、场景摆件及引用画面，仅用于非商业的个人展示。署名、来源与许可见 `about.html` 和 `island/index.html` 的注释。复制、更新或转发 Island 时，请保留这些注释、原有许可及模型中的 AIGC 标记。
