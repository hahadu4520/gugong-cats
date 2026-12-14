# 我在故宫找猫猫

## Palace Cats · The Forbidden City

Follow Lizi from Meridian Gate to the Golden Water Bridges. Hunt for six cats, hop onto the roof with Space and explore 25 illustrated notes about the palace. On touchscreens, swipe up with two fingers to jump. No account is required.

Share the English homepage at `/en/`. Play now opens the full game at `/en/play/`. The three-stop mini game remains available at its previous address, `/en/quick/`. For a local preview, run `python -m http.server 8080 --bind 127.0.0.1 --directory public` and open http://127.0.0.1:8080/en/ . Serve from the site root so both editions can load the same models and textures.

从午门出发，陪橘白猫栗子穿过内金水桥，一路找到太和门。点击“开始找猫”进入三维故宫，调查建筑细节，收集六只猫的图鉴。

## 运行网站

这里保存可直接运行的网页、游戏脚本、场景模型数据、贴图和分享图。Blender 工程、参考照片、评估视频与旧版单文件预览单独留在制作电脑。

在仓库根目录执行以下两行命令，用浏览器打开 http://127.0.0.1:8080/ 。

```sh
python check.py
python -m http.server 8080 --bind 127.0.0.1 --directory public
```

- `/` 是首页。分享时请用首页链接。
- `/quick/` 保留给原有链接和无法加载三维场景的设备，中英文首页均不展示试玩入口。
- 中英文首页共用 `public/home.css`，分享封面分别位于 `public/cover.jpg` 和 `public/en/cover.jpg`。
- `/play/` 是三维版。使用现代浏览器，需要 WebGL 和 DecompressionStream。游戏脚本在 `public/play/assets/walk-*.js`，其中较小的文件是 Three.js 授权声明。
- 玩家无需登录。三维进度保存在当前浏览器，换浏览器或域名后进度独立。
- 中英文首页左上角可以切换语言。同一个网址下，中英文三维版共用存档。英文页面使用独立的分享封面，分享路径为 `/en/`。
- 英文版的文字和场景脚本位于 `public/en/play/game-*.js`，修改脚本后请将文件名中的摘要更新为 SHA-256 前 12 位，同步修改 `public/en/play/index.html`。中英文版共用模型及贴图，发布时保留 `public` 完整目录。

## Cloudflare Pages

只发布 `public` 里的文件。无需安装前端依赖或执行构建。使用 Git 集成时选择生产分支 `main`，框架选 None，构建命令留空，输出目录填 `public`，根目录保持默认。只向 Cloudflare 授权这个仓库。若用 Wrangler 直接上传，更新代码后需要单独部署。

首页通过 `_worker.js` 自动生成当前域名的分享地址与绝对封面地址。本地 Python 预览只提供静态页面。请在正式域名检查首页的 og:url、og:image 和 twitter:image。游戏大文件由 Pages 直接分发，保留 .bin 后缀和原始字节。

修改三维素材或脚本时，请同步更新文件名里的内容摘要和引用位置，以免浏览器继续使用旧版。推送前运行 `python check.py`。
