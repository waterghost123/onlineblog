// 云厂商价格查询网站主脚本

// 初始化函数
document.addEventListener('DOMContentLoaded', function() {
  console.log('云厂商价格查询网站已加载');
  
  // 初始化工具函数
  initUtils();
});

// 工具函数
function initUtils() {
  // 格式化价格
  window.formatPrice = function(price) {
    return '¥' + price;
  };

  // 获取配置键
  window.getConfigKey = function(cpu, memory, bandwidth, disk) {
    return `${cpu}_${memory}_${bandwidth}_${disk}`;
  };

  // 加载外部数据
  window.loadPricingData = async function(url) {
    try {
      const response = await fetch(url);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('加载价格数据失败:', error);
      return null;
    }
  };
}

// 导出到全局
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    cloudPricingData: typeof cloudPricingData !== 'undefined' ? cloudPricingData : null,
    aiProjectData: typeof aiProjectData !== 'undefined' ? aiProjectData : null
  };
}
