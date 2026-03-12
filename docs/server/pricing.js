// 云厂商服务器价格数据
const cloudPricingData = {
  providers: [
    {
      id: "langlang",
      name: "浪浪云",
      nameEn: "LangLang Cloud",
      firstPurchase: {
        "1_1_1_20": 19,
        "1_1_3_20": 25,
        "1_1_5_20": 35,
        "2_2_1_40": 35,
        "2_2_3_40": 45,
        "2_2_5_40": 55,
        "4_4_1_40": 65,
        "4_4_3_40": 79,
        "4_4_5_40": 99,
        "8_8_1_50": 129,
        "8_8_3_50": 159,
        "8_8_5_50": 199,
        "16_16_1_100": 259,
        "16_16_3_100": 319,
        "16_16_5_100": 399
      },
      renewal: {
        "1_1_1_20": 39,
        "1_1_3_20": 49,
        "1_1_5_20": 65,
        "2_2_1_40": 69,
        "2_2_3_40": 89,
        "2_2_5_40": 109,
        "4_4_1_40": 129,
        "4_4_3_40": 159,
        "4_4_5_40": 199,
        "8_8_1_50": 259,
        "8_8_3_50": 319,
        "8_8_5_50": 399,
        "16_16_1_100": 519,
        "16_16_3_100": 639,
        "16_16_5_100": 799
      },
      website: "https://www.langlangcloud.com",
      features: ["国内BGP线路", "7x24小时支持", "免费换IP"]
    },
    {
      id: "tencent",
      name: "腾讯云",
      nameEn: "Tencent Cloud",
      firstPurchase: {
        "1_1_1_20": 23,
        "1_1_3_20": 30,
        "1_1_5_20": 40,
        "2_2_1_40": 38,
        "2_2_3_40": 50,
        "2_2_5_40": 62,
        "4_4_1_40": 72,
        "4_4_3_40": 88,
        "4_4_5_40": 110,
        "8_8_1_50": 140,
        "8_8_3_50": 175,
        "8_8_5_50": 220,
        "16_16_1_100": 280,
        "16_16_3_100": 350,
        "16_16_5_100": 440
      },
      renewal: {
        "1_1_1_20": 45,
        "1_1_3_20": 58,
        "1_1_5_20": 78,
        "2_2_1_40": 75,
        "2_2_3_40": 98,
        "2_2_5_40": 122,
        "4_4_1_40": 142,
        "4_4_3_40": 175,
        "4_4_5_40": 218,
        "8_8_1_50": 278,
        "8_8_3_50": 345,
        "8_8_5_50": 435,
        "16_16_1_100": 558,
        "16_16_3_100": 695,
        "16_16_5_100": 870
      },
      website: "https://cloud.tencent.com",
      features: ["腾讯生态", "全球CDN", "安全防护"]
    },
    {
      id: "aliyun",
      name: "阿里云",
      nameEn: "Aliyun",
      firstPurchase: {
        "1_1_1_20": 24,
        "1_1_3_20": 32,
        "1_1_5_20": 42,
        "2_2_1_40": 40,
        "2_2_3_40": 52,
        "2_2_5_40": 65,
        "4_4_1_40": 75,
        "4_4_3_40": 92,
        "4_4_5_40": 115,
        "8_8_1_50": 145,
        "8_8_3_50": 182,
        "8_8_5_50": 228,
        "16_16_1_100": 290,
        "16_16_3_100": 362,
        "16_16_5_100": 455
      },
      renewal: {
        "1_1_1_20": 48,
        "1_1_3_20": 62,
        "1_1_5_20": 82,
        "2_2_1_40": 78,
        "2_2_3_40": 102,
        "2_2_5_40": 128,
        "4_4_1_40": 148,
        "4_4_3_40": 182,
        "4_4_5_40": 228,
        "8_8_1_50": 288,
        "8_8_3_50": 358,
        "8_8_5_50": 448,
        "16_16_1_100": 578,
        "16_16_3_100": 718,
        "16_16_5_100": 898
      },
      website: "https://www.aliyun.com",
      features: ["阿里巴巴生态", "飞天系统", "企业级服务"]
    },
    {
      id: "west",
      name: "西部数码",
      nameEn: "West.cn",
      firstPurchase: {
        "1_1_1_20": 18,
        "1_1_3_20": 24,
        "1_1_5_20": 32,
        "2_2_1_40": 32,
        "2_2_3_40": 42,
        "2_2_5_40": 52,
        "4_4_1_40": 58,
        "4_4_3_40": 72,
        "4_4_5_40": 92,
        "8_8_1_50": 115,
        "8_8_3_50": 145,
        "8_8_5_50": 185,
        "16_16_1_100": 235,
        "16_16_3_100": 295,
        "16_16_5_100": 375
      },
      renewal: {
        "1_1_1_20": 36,
        "1_1_3_20": 48,
        "1_1_5_20": 64,
        "2_2_1_40": 65,
        "2_2_3_40": 85,
        "2_2_5_40": 105,
        "4_4_1_40": 118,
        "4_4_3_40": 148,
        "4_4_5_40": 185,
        "8_8_1_50": 235,
        "8_8_3_50": 295,
        "8_8_5_50": 375,
        "16_16_1_100": 475,
        "16_16_3_100": 595,
        "16_16_5_100": 755
      },
      website: "https://www.west.cn",
      features: ["域名服务优", "BGP线路", "免费备案"]
    },
    {
      id: "baidu",
      name: "百度智能云",
      nameEn: "Baidu Cloud",
      firstPurchase: {
        "1_1_1_20": 22,
        "1_1_3_20": 29,
        "1_1_5_20": 38,
        "2_2_1_40": 36,
        "2_2_3_40": 48,
        "2_2_5_40": 58,
        "4_4_1_40": 68,
        "4_4_3_40": 85,
        "4_4_5_40": 105,
        "8_8_1_50": 132,
        "8_8_3_50": 168,
        "8_8_5_50": 208,
        "16_16_1_100": 265,
        "16_16_3_100": 335,
        "16_16_5_100": 420
      },
      renewal: {
        "1_1_1_20": 44,
        "1_1_3_20": 56,
        "1_1_5_20": 75,
        "2_2_1_40": 72,
        "2_2_3_40": 95,
        "2_2_5_40": 118,
        "4_4_1_40": 135,
        "4_4_3_40": 168,
        "4_4_5_40": 208,
        "8_8_1_50": 265,
        "8_8_3_50": 335,
        "8_8_5_50": 418,
        "16_16_1_100": 530,
        "16_16_3_100": 670,
        "16_16_5_100": 840
      },
      website: "https://login.bce.baidu.com",
      features: ["AI能力集成", "百度搜索生态", "智能推荐"]
    }
  ],

  // 获取价格
  getPrice: function(providerId, purchaseType, cpu, memory, bandwidth, disk) {
    const provider = this.providers.find(p => p.id === providerId);
    if (!provider) return null;

    const key = `${cpu}_${memory}_${bandwidth}_${disk}`;
    const pricing = purchaseType === "first" ? provider.firstPurchase : provider.renewal;
    return pricing[key] || null;
  },

  // 获取所有提供商的指定配置价格
  getAllPrices: function(purchaseType, cpu, memory, bandwidth, disk) {
    const results = [];
    const key = `${cpu}_${memory}_${bandwidth}_${disk}`;
    const pricing = purchaseType === "first" ? 
      this.providers.map(p => ({ provider: p, prices: p.firstPurchase })) :
      this.providers.map(p => ({ provider: p, prices: p.renewal }));

    pricing.forEach(item => {
      const price = item.prices[key];
      if (price) {
        results.push({
          provider: item.provider,
          price: price
        });
      }
    });

    // 按价格排序
    results.sort((a, b) => a.price - b.price);
    return results;
  }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
  const searchBtn = document.getElementById('search-btn');
  const resultsContainer = document.getElementById('pricing-results');
  
  if (searchBtn && resultsContainer) {
    searchBtn.addEventListener('click', function() {
      const purchaseType = document.getElementById('purchase-type').value;
      const cpu = document.getElementById('cpu-cores').value;
      const memory = document.getElementById('memory').value;
      const bandwidth = document.getElementById('bandwidth').value;
      const disk = document.getElementById('disk').value;

      const prices = cloudPricingData.getAllPrices(purchaseType, cpu, memory, bandwidth, disk);
      
      if (prices.length === 0) {
        resultsContainer.innerHTML = '<p class="hint">未找到符合条件的配置</p>';
        return;
      }

      let html = '<div class="price-table"><table>';
      html += '<thead><tr>';
      html += '<th>排名</th>';
      html += '<th>云厂商</th>';
      html += '<th>配置</th>';
      html += '<th>价格 (元/月)</th>';
      html += '<th>特点</th>';
      html += '<th>购买链接</th>';
      html += '</tr></thead><tbody>';

      const configText = `${cpu}核${memory}GB${bandwidth}Mbps${disk}GB`;
      const typeText = purchaseType === 'first' ? '首次购买' : '老用户续费';

      prices.forEach((item, index) => {
        const isBest = index === 0;
        const rowClass = isBest ? 'best-price' : '';
        html += `<tr class="${rowClass}">`;
        html += `<td>${isBest ? '🏆' : index + 1}</td>`;
        html += `<td><strong>${item.provider.name}</strong></td>`;
        html += `<td>${configText}</td>`;
        html += `<td class="price">${isBest ? '<strong>' : ''}¥${item.price}${isBest ? '</strong>' : ''}</td>`;
        html += `<td>${item.provider.features.join(', ')}</td>`;
        html += `<td><a href="${item.provider.website}" target="_blank" class="buy-link">购买</a></td>`;
        html += '</tr>';
      });

      html += '</tbody></table></div>';
      html += `<p class="result-tip">${typeText}最优价格: <strong>¥${prices[0].price}</strong> (${prices[0].provider.name})</p>`;
      
      resultsContainer.innerHTML = html;
    });
  }
});
