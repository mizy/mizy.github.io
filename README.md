# mizy — projects & apps

Static GitHub Pages project directory. The homepage introduces mizy through evidenced case studies, then retains the original project launcher.

## Maintain the directory

- Add or update apps in `assets/gallery.js` (the homepage's current data + renderer). `assets/projects.js` remains as legacy data for the older directory renderer; keep both in sync when an item is shared.
- Add public apps with a verified Pages URL. Public source projects may link to their repository. A private or closed-source project can remain as a capability case study only when its entry is marked `private: true`, its category says `私有项目` / `闭源项目`, and no repository or source link is rendered.
- Use a working Pages URL for an app, never an invented route. Never publish a link to a private repository. `PROJECTS` contains ready-to-open apps and creative collections; `SOURCE_PROJECTS` contains earlier projects, including source-only work. Any private/closed-source entry there must also be marked `private: true` and rendered without a repository link.
- Keep the public handle mizy; do not add legal name, contact details, or employer information without separate approval. Do not import private repository content or history into this public homepage.
- New apps can live at their own repository Pages URL. No homepage router or build step is needed.
- The 3D print archive (`/mz-3d-print/`) is published by its own repository, `mizy/mz-3d-print`. This repo only links to it and keeps a copy of its preview thumbnail; never re-add an `mz-3d-print/` directory here.

Preview with a static HTTP server. Test desktop and mobile, search, category filters, empty/reset states and destination links before publishing.

## DOM-first homepage

The root page is semantic HTML: real headings, links, articles, search and filter controls. All content and navigation work without WebGPU. `assets/gallery.js` is the current gallery data source; `assets/projects.js` is retained for the older directory renderer. Do not invent a Pages route for a source project.

Application cards use verified screenshots captured from their public interfaces in clean browser contexts. The retire-sim cover must show the current pixel-town game, not the retired slider form; the 3D viewer cover must show the current build with a loaded model, not an empty or loading viewport. The 3D printing card uses a privacy-safe model preview. Cards in the full directory have equal layout prominence and standard HTML links. Featured works are intentionally curated above it. No decorative 3D or GPU effects are used where they do not help identify the project.

Historical descriptions were checked against the public mizy profile README history and project READMEs. The original MiniGL/DragonBones introduction is preserved in natural Chinese; no profile statistics or personal identity details are imported. A private project may be named only when it is explicitly marked `私有项目` / `闭源项目`, with no public source link.

`CAE Toolkit` is currently a private repository. It stays listed for the capability description, marked as `私有项目`, and must not link to `github.com/mizy/cae-toolkit`.

## PWA / 离线

站点可安装为 PWA，入口在根目录：

- `manifest.json`：应用名、图标（`assets/icons/`）、启动路径 `/`、`display: standalone`
- `sw.js`：Service Worker，作用域 `/`。预缓存主页、离线页和全部首页缩略图；只清除本主页的旧缓存，不动同站点其他应用缓存
- `offline.html`：没有网络且页面未缓存时的兜底页
- `assets/pwa.js`：在根页注册 Service Worker

3D 打印档案有自己的 `manifest.json` / `sw.js`，作用域 `/mz-3d-print/`，由 `mizy/mz-3d-print` 仓库发布，从该页面安装会得到一个独立的应用。

缓存规则：

- 导航请求：先走网络，成功就写入缓存；断网时回落到缓存，再回落到 `offline.html`
- 页面 CSS / JS / manifest：先用缓存，同时后台更新
- 模型下载文件、模型预览图与跨域请求不经过根 Service Worker，始终走网络

改动上述预缓存列表或离线页后，必须把 `sw.js` 里的 `CACHE_VERSION` 加一，旧缓存会在下次激活时清掉。

## 自动上线

- **推送即发布**：`.github/workflows/deploy.yml` 在 push 到 `main` 后跑自检、把公开文件（`index.html`、`manifest.json`、`sw.js`、`offline.html`、`assets/`）拷进 `_site`，再用 Pages 的 Actions 发布。`tools/` 只放自检脚本，**不属于线上内容**，不会被打包。
- **发布前自检**：同一个 workflow 先跑 `node tools/check-site.mjs`（首页本地引用、应用缩略图、manifest 图标、Service Worker 预缓存清单），任一项对不上就停下，不会发坏页面。
- **3D 打印档案不在这里发布**：`/mz-3d-print/` 由 `mizy/mz-3d-print` 仓库自己的 `.github/workflows/deploy.yml` 发布到同一个 Pages 路径。那个仓库 push 即上线，索引页由 `node tools/build-site.mjs` 从 `models/*/MODEL.json` 生成，`node tools/check-site.mjs` 在发布前校验链接、manifest 和 SW。本仓库只保留一张首页缩略图（`assets/thumbnails/mz-3d-print.webp`）。

## 首页数字人

右下角为独立透明背景的 3D 数字人：进站挥手，鼠标靠近会跟随目光，悬停会抬头微笑；点击或手机轻点会轮换八条气泡与配套动作，包括小跳、双手伸懒腰、托手沉思、张手展示和鞠躬。拖动可查看侧面，松手后角色会点头。没人互动时会间隔眨眼、左右张望、舒展肩膀或呼吸，不弹出气泡；切到后台暂停。没有对话面板、输入框或自动播放音频；气泡会自行消失。首次点击若模型还在加载，会显示简短提示并在装好后补播动作；下载失败时可再点人物重试。低流量、减少动态、离线或没有可用显卡时可用静态形象，保留点击气泡。

头像播放模块使用 Three.js 0.187.0 与 Draco 解码，不影响页面已有的 3D Viewer 应用入口。依赖含许可证，使用 `python3 tools/copy-avatar-runtime.py /path/to/node_modules/three` 固定更新；`guide-expressions.glb` 为当前造型的独立网页导出，不含语音、原始参考或 Blender 文件。响应图片及向导 UI 可以离线，重模型不进预缓存。

测试：启动静态服务器后，运行 `SITE_URL=http://127.0.0.1:8771/ node tools/check-avatar.cjs`（需 Playwright；可用 `PLAYWRIGHT_PATH` 和 `CHROME_PATH` 指向既有安装）。覆盖默认 3D 打招呼、悬停、点击与触屏、拖动不误触、键盘、移动布局、主页搜索、动作轮换和小跳离地、离线、减少动态、慢网加载及模型下载重试。
