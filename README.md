# CAICP 交互式可视化学习站

纯静态、零外部依赖的 AI 与算法交互式图解网站，直接打开 `index.html` 即可离线使用，也可一键部署到任何静态托管平台分享给同学。

## 包含模块

- `index.html`：学习站目录首页
- `algorithms.html`：冒泡/选择、插入/快排、多条件排序、DFS/BFS（6 点入门 & 10 点含环进阶）、贪心
- `ml-models.html`：回归/分类/聚类、KNN、K-means、SVM、决策树与真实 Gini 过拟合实验
- `eval-metrics.html`：混淆矩阵（准确率/精确率/召回率）、MAE vs MSE
- `neural-net.html`：单神经元计算器、ReLU/Sigmoid 曲线、MLP、训练 vs 推理
- `cnn.html`：卷积滑动、直观输出尺寸计算器、最大/平均池化、展平与全连接
- `bayes-qkv.html`：贝叶斯定理、Transformer QKV、最小二乘法、最大似然估计 MLE

## 一键发布到公网的方式（任选其一）

1. **GitHub Pages（免费、永久、稳定）**：新建公开仓库并推送本目录所有文件 → `Settings` → `Pages` → 选择 `main` 分支根目录即可获得 `https://<用户名>.github.io/<仓库名>/`。
2. **Netlify Drop（零账号命令行，拖拽即可）**：打开 `https://app.netlify.com/drop`，直接把整个 `caicp-visuals` 文件夹拖进去，几秒钟生成公开网址。
3. **Cloudflare Pages / Vercel**：导入 GitHub 仓库，无需构建命令，输出目录留空（`/`）。
