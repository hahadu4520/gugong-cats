# 我在故宫找猫猫

从午门出发，陪橘白猫栗子穿过内金水桥，一路找到太和门。手机可先玩三张场景图，完整版能自由走动、调查建筑细节，收集六只猫的图鉴。

## 运行网站

这里保存可直接运行的网页、游戏脚本、场景模型数据、贴图和分享图。Blender 工程、参考照片、评估视频与旧版单文件预览单独留在制作电脑。

在仓库根目录执行以下两行命令，用浏览器打开 http://127.0.0.1:8080/ 。

```sh
python check.py
python -m http.server 8080 --bind 127.0.0.1 --directory public
```

- `/` 是首页。分享时请用首页链接。
- `/quick/` 是轻量试玩，适合手机和低性能设备。
- `/play/` 是三维版。使用现代浏览器，需要 WebGL 和 DecompressionStream。游戏脚本在 `public/play/assets/walk-*.js`，其中较小的文件是 Three.js 授权声明。
- 玩家无需登录。三维进度保存在当前浏览器，换浏览器或域名后进度独立。

## Cloudflare Pages

只发布 `public` 里的文件。无需安装前端依赖或执行构建。使用 Git 集成时选择生产分支 `main`，框架选 None，构建命令留空，输出目录填 `public`，根目录保持默认。只向 Cloudflare 授权这个仓库。若用 Wrangler 直接上传，更新代码后需要单独部署。

首页通过 `_worker.js` 自动生成当前域名的分享地址与绝对封面地址。本地 Python 预览只提供静态页面。请在正式域名检查首页的 og:url、og:image 和 twitter:image。游戏大文件由 Pages 直接分发，保留 .bin 后缀和原始字节。

修改三维素材或脚本时，请同步更新文件名里的内容摘要和引用位置，以免浏览器继续使用旧版。推送前运行 `python check.py`。
