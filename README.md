# XiZYZ.github.io

朱砚舟（Yan Zhou ZHU）的个人主页源码。纯静态站点，无构建步骤、无第三方依赖，由 GitHub Pages 直接托管。

- 线上地址（发布后）：<https://xiyzyz.github.io/>
- 仓库地址：<https://github.com/XiZYZ/XiZYZ.github.io>

## 站点构成

| 路径 | 说明 |
| --- | --- |
| `index.html` | 首页：联系方式、学术经历、研究兴趣、代表性成果 |
| `publications.html` | 学术成果完整列表（条目由 `assets/papers.js` 渲染） |
| `about.html` | 关于我：以 iframe 嵌入 3D「月夜庭院」浮岛 |
| `island/index.html` | 3D 浮岛的单文件导出（约 19 MB，Three.js 运行时、模型与贴图全部内嵌，不依赖外部网络资源） |
| `assets/` | 样式与脚本：`style.css`、`about.css`、`site.js`、`about.js`、`papers.js` |
| `.nojekyll` | 让 GitHub Pages 跳过 Jekyll，按原样发布文件 |
| `.audit/`、`.audit-*.png` | 本地检查脚本与截图，不属于站点，已被 `.gitignore` 忽略 |

没有 `package.json`，不需要 `npm install` 或打包；改页面直接编辑 HTML / CSS / JS 即可。

## 本地预览

不要直接双击 HTML 文件（3D 浮岛通过 iframe 内嵌，`file://` 下浏览器可能隔离跨文档访问）。在仓库根目录启动一个静态服务器：

```powershell
python -m http.server 8000
```

然后打开 <http://localhost:8000/>。首页、学术成果、关于我分别对应 `/`、`/publications.html`、`/about.html`。

## 发布到 GitHub Pages

仓库名 `XiZYZ.github.io` 对应用户站，站点直接发布在域名根路径 `https://xiyzyz.github.io/`。

1. 将本地 `main` 推送到 GitHub（本地提交完成后）：

   ```powershell
   git push -u origin main
   ```

2. 打开仓库的 **Settings → Pages**，在 **Build and deployment** 下：
   - **Source** 选 `Deploy from a branch`
   - **Branch** 选 `main`，目录选 `/ (root)`，点击 **Save**
3. 等待 Actions 里的 `pages build and deployment` 运行完成（通常一两分钟），访问 <https://xiyzyz.github.io/>。

之后每次 `push` 到 `main`，Pages 都会自动重新发布，不需要额外配置 GitHub Actions 工作流。仓库需为公开（public）仓库（GitHub Free 方案下 Pages 要求）。

## 日常更新提示

- 修改 CSS / JS 后，把引用它的 HTML 里的 `?v=N` 版本号加一（见各页面的 `<link>` / `<script>`），避免访客继续用旧缓存。
- 增删论文改 `assets/papers.js`；替换 3D 浮岛时覆盖 `island/index.html`，并更新 `about.html` 中 iframe 地址的 `?v=...`。
- 「关于我」首次进入需要下载约 19 MB 的浮岛文件并实时解压、进行 WebGL 渲染，加载会比其它页面慢，建议在桌面浏览器中查看。

## 素材署名与许可

3D 浮岛内含第三方角色模型、场景摆件及引用画面，仅用于非商业的个人展示。完整署名、来源与许可保留在 `about.html` 末尾注释和 `island/index.html` 文件头中；复制、更新或转发浮岛时请保留这些注释、原有许可及模型中的 AIGC 标记。
