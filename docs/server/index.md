# 服务器价格查询

选择您的购买类型和配置，查询各云厂商的服务器价格。

## 查询条件

<div class="pricing-filter">
  <div class="filter-group">
    <label for="purchase-type">购买类型:</label>
    <select id="purchase-type">
      <option value="first">首次购买</option>
      <option value="renewal">老用户续费</option>
    </select>
  </div>
  <div class="filter-group">
    <label for="cpu-cores">CPU核心:</label>
    <select id="cpu-cores">
      <option value="1">1核</option>
      <option value="2" selected>2核</option>
      <option value="4">4核</option>
      <option value="8">8核</option>
      <option value="16">16核</option>
    </select>
  </div>
  <div class="filter-group">
    <label for="memory">内存:</label>
    <select id="memory">
      <option value="1">1GB</option>
      <option value="2" selected>2GB</option>
      <option value="4">4GB</option>
      <option value="8">8GB</option>
      <option value="16">16GB</option>
    </select>
  </div>
  <div class="filter-group">
    <label for="bandwidth">带宽:</label>
    <select id="bandwidth">
      <option value="1">1Mbps</option>
      <option value="3" selected>3Mbps</option>
      <option value="5">5Mbps</option>
      <option value="10">10Mbps</option>
    </select>
  </div>
  <div class="filter-group">
    <label for="disk">硬盘:</label>
    <select id="disk">
      <option value="20">20GB</option>
      <option value="40" selected>40GB</option>
      <option value="50">50GB</option>
      <option value="100">100GB</option>
    </select>
  </div>
</div>

<button id="search-btn" class="md-button md-button--primary">查询价格</button>

## 价格结果

<div id="pricing-results" class="pricing-results">
  <p class="hint">请选择查询条件后点击"查询价格"按钮</p>
</div>

## 价格说明

| 云厂商 | 首次购买特点 | 老用户续费特点 |
|--------|--------------|----------------|
| 浪浪云 | 新用户专享低价 | 续费价格较高 |
| 腾讯云 | 新人专区优惠 | 续费享折扣 |
| 阿里云 | 新用户首单特惠 | 常规续费价 |
| 西部数码 | 新用户低价 | 续费优惠 |
| 百度智能云 | 新用户专属价 | 续费价格稳定 |

## 推广链接

通过以下链接购买可享受专属优惠：

<div class="promotion-links">
  <div class="provider-link">
    <span class="provider-name">浪浪云</span>
    <a href="#" class="affiliate-link" data-provider="langlang">立即购买</a>
  </div>
  <div class="provider-link">
    <span class="provider-name">腾讯云</span>
    <a href="#" class="affiliate-link" data-provider="tencent">立即购买</a>
  </div>
  <div class="provider-link">
    <span class="provider-name">阿里云</span>
    <a href="#" class="affiliate-link" data-provider="aliyun">立即购买</a>
  </div>
  <div class="provider-link">
    <span class="provider-name">西部数码</span>
    <a href="#" class="affiliate-link" data-provider="west">立即购买</a>
  </div>
  <div class="provider-link">
    <span class="provider-name">百度智能云</span>
    <a href="#" class="affiliate-link" data-provider="baidu">立即购买</a>
  </div>
</div>

<script src="server/pricing.js"></script>
