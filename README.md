# 玉溪师范学院三维数字校园 · YXNU Campus

[在线漫游](https://yxnu-campus.junhaoyang180.chatgpt.site/) · [直接看田径场西侧](https://yxnu-campus.junhaoyang180.chatgpt.site/#west)

从田径场主席台升起，越过教师公寓，沿白色屋顶的风雨馆转向西门。这个项目用程序生成玉溪师范学院的山地校园，可在浏览器自由漫游，也可以用同一份模型制作 90 秒航拍。

![田径场、教师公寓与风雨馆俯视图](preview/frame2700.jpg)

| 主席台后方的教师公寓 | 红塔山路旁的风雨馆 |
| --- | --- |
| ![教师公寓](preview/frame2702.jpg) | ![风雨馆](preview/frame2704.jpg) |

个人非官方作品。地形和建筑参考校园全景、照片及卫星图，位置、坡度、楼高和立面为估算，室内为创作场景。校徽用于标识学校，相关权利归原权利人所有。

## 体验

使用支持 WebGL 2 的现代浏览器。拖动旋转，右键拖动平移，滚轮或双指缩放。底部可切换地标。

| 按键 | 功能 |
| --- | --- |
| P | 开始或退出航拍 |
| 空格、左右方向键 | 航拍暂停、继续或逐帧查看 |
| F、WASD | 切换步行模式、移动 |
| H | 隐藏或显示界面 |

## 从源码构建

建议使用 64 位 Node.js 22 或更新版本。构建脚本仅使用 Node 内置模块，无需安装 npm 依赖。在仓库根目录运行以下命令。

~~~sh
npm run build
npm run check
~~~

双击生成的 YXNU-Campus-16.html 即可离线查看。YXNU-Campus-16.glb 可导入 Blender。检查脚本会校验模型数据、步行路径和相机与场景的距离。

如需部署静态网站，运行以下命令，将 dist 目录整体发布。若本机安装了 Python 3，也可启动本地预览。

~~~sh
npm run site
python -m http.server 8080 --directory dist
~~~

打开 http://localhost:8080/ 。分块版需要通过 HTTP 加载，请保留全部网格文件。

## 修改场景与运镜

部分脚本沿用开发阶段的文件名。当前构建输出为第 16 版。

| 文件 | 用途 |
| --- | --- |
| final15.cjs | 地形、建筑、道路、植被及标识 |
| route15.cjs、flight-edit.cjs | 基础航线与第 16 版教师公寓、风雨馆镜头 |
| export15.cjs、viewer15.txt | GLB 导出与 WebGL 漫游 |
| web.cjs、download.js | 网格分块压缩、加载和校验 |
| campus15.py | 导入 GLB，创建 Blender 相机、灯光和动画 |
| render16.cpp | Windows 离线渲染器 |

先运行 npm run build。使用 Blender 5.x 在全新默认场景执行 campus15.py，脚本要求目标 blend 文件尚不存在。可从项目目录调用 blender --background --factory-startup --python campus15.py 。

Windows 上安装 MinGW-w64 和 FFmpeg 并加入 PATH 后，可在 PowerShell 运行以下命令。请先移走同名视频，渲染器会覆盖输出。

~~~powershell
g++ -O3 -std=c++17 -static render16.cpp -o render.exe
.\render.exe 535 636
.\render.exe
~~~

第一条渲染命令输出两张 PPM 预览，第二条生成 1536 × 864、30 fps 的静音 MP4。仓库保留源码和必要素材，未包含配乐、预编译程序、成片及大型生成文件。

![第 16 版航拍画面](preview/finalreview16.jpg)
