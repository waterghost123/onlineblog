# AI技术项目

本模块展示各类AI技术项目的服务器配置推荐，帮助您选择合适的云服务器部署AI应用。

## 项目分类

<div class="project-categories">
  <div class="category-card" data-category="llm">
    <h3>🧠 大语言模型 (LLM)</h3>
    <p>部署 LLama, ChatGLM, Qwen 等大语言模型</p>
  </div>
  <div class="category-card" data-category="cv">
    <h3>🖼️ 计算机视觉</h3>
    <p>图像分类、目标检测、OCR 等视觉AI项目</p>
  </div>
  <div class="category-card" data-category="nlp">
    <h3>📝 自然语言处理</h3>
    <p>文本分类、情感分析、实体识别等NLP任务</p>
  </div>
  <div class="category-card" data-category="audio">
    <h3>🎙️ 语音识别</h3>
    <p>语音转文本、文本转语音等项目</p>
  </div>
</div>

## 推荐配置查询

<div class="ai-config-filter">
  <div class="filter-group">
    <label for="project-type">项目类型:</label>
    <select id="project-type">
      <option value="llm">大语言模型</option>
      <option value="cv">计算机视觉</option>
      <option value="nlp">自然语言处理</option>
      <option value="audio">语音识别</option>
    </select>
  </div>
  <div class="filter-group">
    <label for="project-scale">项目规模:</label>
    <select id="project-scale">
      <option value="small">个人/小型项目</option>
      <option value="medium">中小型项目</option>
      <option value="large">企业级项目</option>
    </select>
  </div>
</div>

<button id="config-search-btn" class="md-button md-button--primary">查询推荐配置</button>

## 配置结果

<div id="ai-config-results" class="ai-config-results">
  <p class="hint">请选择项目类型和规模后点击"查询推荐配置"按钮</p>
</div>

## 常见AI项目服务器配置

| 项目类型 | 推荐配置 | 适用场景 |
|---------|---------|---------|
| LLM 7B | 4核16GB+GTX 1660 | 本地部署ChatGLM-6B |
| LLM 14B | 8核32GB+RTX 3080 | 部署LLaMA-2-13B |
| CV 推理 | 4核8GB | 图像分类API服务 |
| CV 训练 | 8核32GB+RTX 4090 | 小规模模型训练 |
| NLP 训练 | 8核64GB | BERT微调训练 |
| 语音识别 | 4核16GB | Whisper推理服务 |

## 部署指南

### 1. 环境准备
- 选择合适的操作系统 (Ubuntu 20.04+ / CentOS 8+)
- 安装 CUDA 和 cuDNN (对于GPU项目)
- 配置 Python 环境

### 2. 模型部署
- 使用 Docker 容器化部署
- 配置 Nginx 反向代理
- 设置 HTTPS 访问

### 3. 监控与运维
- 部署监控面板 (Prometheus + Grafana)
- 配置日志收集 (ELK Stack)
- 设置告警通知

<script src="ai-projects/projects.js"></script>
