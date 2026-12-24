<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Jay2002-whu/Jay2002-whu/2916332512124b2f372fdfb380e6885986a35f25/assets/wuhan-night.svg?v=whu">
    <img src="https://raw.githubusercontent.com/Jay2002-whu/Jay2002-whu/2916332512124b2f372fdfb380e6885986a35f25/assets/wuhan-day.svg?v=whu" width="100%" alt="Jay2002-whu · 武汉大学牌坊与黄鹤楼，卫星掠过江面，列车驶过长江">
  </picture>
</p>

<p align="center">
  <a href="#research">Research</a>　·　<a href="#selected-publication">Paper</a>　·　<a href="#projects">Projects</a>　·　<a href="#toolbox">Tools</a>　·　<a href="#commit-wuhan">Wuhan</a>　·　<a href="https://jay2002-whu.github.io/jelly-island/"><strong>▶ Play</strong></a>
</p>

<p align="center">
  <strong>Hi, I’m Jay2002-whu.</strong> I study 3D city reconstruction at <a href="https://www.whu.edu.cn/"><strong>Wuhan University</strong></a>.<br>
  How accurately can we recover a building’s height from a handful of satellite or aerial images?
</p>

<p align="center">我在武汉大学研究卫星与无人机影像三维重建，关注高斯泼溅如何还原建筑几何，以及如何检验重建精度。</p>

## Research

<table>
<tr>
<td width="33%" align="center"><img src="./assets/orbit.svg" alt="卫星从不同视角观测城市" width="100%"><br><strong>Satellite Imagery</strong><br>多视角卫星影像</td>
<td width="34%" align="center"><img src="./assets/splats.svg" alt="从离散观测到三维城市场景" width="100%"><br><strong>Gaussian Splatting</strong><br>三维高斯重建</td>
<td width="33%" align="center"><img src="./assets/height.svg" alt="对照参考高程测量建筑高度" width="100%"><br><strong>Geometric Accuracy</strong><br>地表与建筑精度评价</td>
</tr>
</table>

## Selected Publication

**[Geometric Consistency Protocol for Foundation Model Features in Multi-View Satellite Imagery](https://arxiv.org/abs/2606.17564)**

Qiyan Luo, **Jie Yang**, Yingdong Pi, Lekang Wen, Mi Wang  
**IGARSS 2026**　·　[Paper](https://arxiv.org/abs/2606.17564)　·　[PDF](https://arxiv.org/pdf/2606.17564)

We use satellite camera geometry to test whether features from different views identify the same point on the ground.

## Projects

<table>
<tr>
<td width="50%" valign="top">
<a href="https://jay2002-whu.github.io/jelly-island/"><img src="./assets/game.svg" width="100%" alt="点击试玩果冻方块岛"></a><br>
<strong>Jelly Island · 果冻方块岛</strong><br>
A 7 × 7 puzzle with daily challenges, nine levels and offline play.<br><br>
<a href="https://jay2002-whu.github.io/jelly-island/"><strong>▶ Play</strong></a> · <a href="https://github.com/Jay2002-whu/jelly-island">Source</a> · <a href="https://github.com/Jay2002-whu/jelly-island/archive/refs/heads/main.zip">Offline ZIP</a>
</td>
<td width="50%" valign="top">
<a href="https://github.com/Jay2002-whu/Jay2002-whu"><img src="https://raw.githubusercontent.com/Jay2002-whu/Jay2002-whu/2916332512124b2f372fdfb380e6885986a35f25/assets/wuhan-night.svg" width="100%" alt="武汉大学牌坊与夜幕中的江城"></a><br>
<strong>Pixel Wuhan · 像素江城</strong><br>
An animated SVG portrait of Wuhan, from the university gate to the Yangtze River.<br><br>
<a href="./assets/wuhan-day.svg">Day</a> · <a href="./assets/wuhan-night.svg">Night</a> · <a href="https://github.com/Jay2002-whu/Jay2002-whu/blob/main/generate.mjs">Generator</a>
</td>
</tr>
</table>

## Toolbox

<img src="./assets/tools.svg" width="100%" alt="Python, C++, JavaScript · PyTorch, CUDA, 3DGS · GDAL, ArcGIS, RPC · Linux, Git, Actions">

<details>
<summary><strong>Beyond Code &amp; Papers · 湖畔工作室</strong></summary>

<p align="center"><img src="./assets/studio.svg" width="100%" alt="想象中的东湖工作室，屏幕上是城市重建模型"></p>

The same little city appears in three views above and on the monitor here. [See how the scenes are drawn](https://github.com/Jay2002-whu/Jay2002-whu/blob/main/scenes.mjs).

</details>

## Commit Wuhan

<img src="./assets/commits.svg" width="100%" alt="按月统计的公开提交量，楼高表示提交数，红旗标出最高月份">

<details>
<summary>How to read the skyline · 数据说明</summary>

Each tower represents one month of public commits authored by <strong>Jay2002-whu</strong>. The tallest tower flies a red flag. A low riverside house or trees mark a zero month.

只统计本账号名下公开、非 Fork 仓库默认分支中，由本人账号署名的当年提交。按 UTC 作者日期归月，不含自动更新图表的机器人提交。楼高按当年峰值等比例缩放，亮窗随楼层增加。颜色按仓库主语言归类后，取当月提交量最多的一类，橙红代表 HTML，金色代表 JavaScript，蓝色代表 Python，紫色代表 C++，其余为青色。

[统计脚本](https://github.com/Jay2002-whu/Jay2002-whu/blob/main/activity.mjs) · [每日更新记录](https://github.com/Jay2002-whu/Jay2002-whu/actions/workflows/skyline.yml)

</details>

<p align="center"><img src="./assets/east-lake.svg" width="100%" alt="东湖日落 · From pixels to the real world"></p>
