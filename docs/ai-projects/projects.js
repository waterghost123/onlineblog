// AI技术项目服务器配置数据
const aiProjectData = {
  categories: [
    {
      id: "llm",
      name: "大语言模型",
      nameEn: "Large Language Model",
      projects: [
        {
          name: "ChatGLM-6B 部署",
          description: "清华开源的中文对话模型",
          scale: {
            small: {
              cpu: 4,
              memory: 16,
              gpu: "GTX 1660 Super",
              gpuMemory: "6GB",
              disk: 100,
              bandwidth: 5,
              price: 199
            },
            medium: {
              cpu: 8,
              memory: 32,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 200,
              bandwidth: 10,
              price: 399
            },
            large: {
              cpu: 16,
              memory: 64,
              gpu: "RTX 4090",
              gpuMemory: "24GB",
              disk: 500,
              bandwidth: 20,
              price: 899
            }
          }
        },
        {
          name: "LLaMA-2-13B 部署",
          description: "Meta开源的大语言模型",
          scale: {
            small: {
              cpu: 8,
              memory: 32,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 150,
              bandwidth: 10,
              price: 449
            },
            medium: {
              cpu: 16,
              memory: 64,
              gpu: "RTX 4090",
              gpuMemory: "24GB",
              disk: 300,
              bandwidth: 15,
              price: 899
            },
            large: {
              cpu: 32,
              memory: 128,
              gpu: "A100",
              gpuMemory: "80GB",
              disk: 500,
              bandwidth: 30,
              price: 1999
            }
          }
        },
        {
          name: "Qwen-14B 部署",
          description: "阿里云开源的大语言模型",
          scale: {
            small: {
              cpu: 8,
              memory: 32,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 150,
              bandwidth: 10,
              price: 429
            },
            medium: {
              cpu: 16,
              memory: 64,
              gpu: "RTX 4090",
              gpuMemory: "24GB",
              disk: 300,
              bandwidth: 15,
              price: 879
            },
            large: {
              cpu: 32,
              memory: 128,
              gpu: "A100",
              gpuMemory: "80GB",
              disk: 500,
              bandwidth: 30,
              price: 1899
            }
          }
        }
      ]
    },
    {
      id: "cv",
      name: "计算机视觉",
      nameEn: "Computer Vision",
      projects: [
        {
          name: "YOLO 目标检测 API",
          description: "实时目标检测推理服务",
          scale: {
            small: {
              cpu: 2,
              memory: 4,
              gpu: "无GPU",
              gpuMemory: "-",
              disk: 50,
              bandwidth: 3,
              price: 59
            },
            medium: {
              cpu: 4,
              memory: 8,
              gpu: "GTX 1660",
              gpuMemory: "6GB",
              disk: 100,
              bandwidth: 5,
              price: 149
            },
            large: {
              cpu: 8,
              memory: 16,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 200,
              bandwidth: 10,
              price: 299
            }
          }
        },
        {
          name: "OCR 文字识别服务",
          description: "图片文字识别提取",
          scale: {
            small: {
              cpu: 2,
              memory: 4,
              gpu: "无GPU",
              gpuMemory: "-",
              disk: 50,
              bandwidth: 3,
              price: 49
            },
            medium: {
              cpu: 4,
              memory: 8,
              gpu: "GTX 1660",
              gpuMemory: "6GB",
              disk: 100,
              bandwidth: 5,
              price: 129
            },
            large: {
              cpu: 8,
              memory: 16,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 200,
              bandwidth: 10,
              price: 269
            }
          }
        },
        {
          name: "图像分类模型训练",
          description: "自定义图像分类模型训练",
          scale: {
            small: {
              cpu: 4,
              memory: 16,
              gpu: "GTX 1660",
              gpuMemory: "6GB",
              disk: 100,
              bandwidth: 5,
              price: 179
            },
            medium: {
              cpu: 8,
              memory: 32,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 200,
              bandwidth: 10,
              price: 379
            },
            large: {
              cpu: 16,
              memory: 64,
              gpu: "RTX 4090",
              gpuMemory: "24GB",
              disk: 500,
              bandwidth: 20,
              price: 799
            }
          }
        }
      ]
    },
    {
      id: "nlp",
      name: "自然语言处理",
      nameEn: "Natural Language Processing",
      projects: [
        {
          name: "BERT 文本分类",
          description: "中文文本分类服务",
          scale: {
            small: {
              cpu: 2,
              memory: 4,
              gpu: "无GPU",
              gpuMemory: "-",
              disk: 50,
              bandwidth: 3,
              price: 49
            },
            medium: {
              cpu: 4,
              memory: 8,
              gpu: "GTX 1660",
              gpuMemory: "6GB",
              disk: 80,
              bandwidth: 5,
              price: 129
            },
            large: {
              cpu: 8,
              memory: 16,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 150,
              bandwidth: 10,
              price: 269
            }
          }
        },
        {
          name: "情感分析 API",
          description: "文本情感分析推理服务",
          scale: {
            small: {
              cpu: 2,
              memory: 2,
              gpu: "无GPU",
              gpuMemory: "-",
              disk: 30,
              bandwidth: 2,
              price: 35
            },
            medium: {
              cpu: 4,
              memory: 8,
              gpu: "无GPU",
              gpuMemory: "-",
              disk: 50,
              bandwidth: 5,
              price: 89
            },
            large: {
              cpu: 8,
              memory: 16,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 100,
              bandwidth: 10,
              price: 249
            }
          }
        },
        {
          name: "NER 命名实体识别",
          description: "中文命名实体识别服务",
          scale: {
            small: {
              cpu: 2,
              memory: 4,
              gpu: "无GPU",
              gpuMemory: "-",
              disk: 40,
              bandwidth: 3,
              price: 45
            },
            medium: {
              cpu: 4,
              memory: 8,
              gpu: "无GPU",
              gpuMemory: "-",
              disk: 60,
              bandwidth: 5,
              price: 99
            },
            large: {
              cpu: 8,
              memory: 16,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 120,
              bandwidth: 10,
              price: 279
            }
          }
        }
      ]
    },
    {
      id: "audio",
      name: "语音识别",
      nameEn: "Speech Recognition",
      projects: [
        {
          name: "Whisper 语音转文字",
          description: "OpenAI Whisper 语音识别",
          scale: {
            small: {
              cpu: 4,
              memory: 8,
              gpu: "GTX 1660",
              gpuMemory: "6GB",
              disk: 80,
              bandwidth: 5,
              price: 139
            },
            medium: {
              cpu: 8,
              memory: 16,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 150,
              bandwidth: 10,
              price: 289
            },
            large: {
              cpu: 16,
              memory: 32,
              gpu: "RTX 4090",
              gpuMemory: "24GB",
              disk: 300,
              bandwidth: 20,
              price: 599
            }
          }
        },
        {
          name: "TTS 文字转语音",
          description: "文本转语音合成服务",
          scale: {
            small: {
              cpu: 2,
              memory: 4,
              gpu: "无GPU",
              gpuMemory: "-",
              disk: 40,
              bandwidth: 3,
              price: 45
            },
            medium: {
              cpu: 4,
              memory: 8,
              gpu: "无GPU",
              gpuMemory: "-",
              disk: 60,
              bandwidth: 5,
              price: 99
            },
            large: {
              cpu: 8,
              memory: 16,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 100,
              bandwidth: 10,
              price: 259
            }
          }
        },
        {
          name: "语音识别训练",
          description: "自定义语音识别模型训练",
          scale: {
            small: {
              cpu: 4,
              memory: 16,
              gpu: "GTX 1660",
              gpuMemory: "6GB",
              disk: 100,
              bandwidth: 5,
              price: 169
            },
            medium: {
              cpu: 8,
              memory: 32,
              gpu: "RTX 3080",
              gpuMemory: "10GB",
              disk: 200,
              bandwidth: 10,
              price: 359
            },
            large: {
              cpu: 16,
              memory: 64,
              gpu: "RTX 4090",
              gpuMemory: "24GB",
              disk: 500,
              bandwidth: 20,
              price: 749
            }
          }
        }
      ]
    }
  ],

  // 获取项目推荐配置
  getConfig: function(projectType, scale) {
    const category = this.categories.find(c => c.id === projectType);
    if (!category) return null;

    const configs = category.projects.map(p => ({
      name: p.name,
      description: p.description,
      config: p.scale[scale]
    }));

    // 按价格排序
    configs.sort((a, b) => a.config.price - b.config.price);
    return configs;
  }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
  const searchBtn = document.getElementById('config-search-btn');
  const resultsContainer = document.getElementById('ai-config-results');
  
  if (searchBtn && resultsContainer) {
    searchBtn.addEventListener('click', function() {
      const projectType = document.getElementById('project-type').value;
      const scale = document.getElementById('project-scale').value;

      const configs = aiProjectData.getConfig(projectType, scale);
      
      if (!configs || configs.length === 0) {
        resultsContainer.innerHTML = '<p class="hint">未找到符合条件的配置</p>';
        return;
      }

      const scaleText = {
        small: "个人/小型项目",
        medium: "中小型项目",
        large: "企业级项目"
      };

      let html = '<div class="config-cards">';
      
      configs.forEach((item, index) => {
        const isRecommended = index === 0;
        html += `<div class="config-card ${isRecommended ? 'recommended' : ''}">`;
        if (isRecommended) {
          html += '<div class="recommended-badge">推荐</div>';
        }
        html += `<h4>${item.name}</h4>`;
        html += `<p class="description">${item.description}</p>`;
        html += '<div class="config-details">';
        html += `<div class="config-item"><span class="label">CPU:</span> ${item.config.cpu}核</div>`;
        html += `<div class="config-item"><span class="label">内存:</span> ${item.config.memory}GB</div>`;
        html += `<div class="config-item"><span class="label">GPU:</span> ${item.config.gpu}</div>`;
        html += `<div class="config-item"><span class="label">显存:</span> ${item.config.gpuMemory}</div>`;
        html += `<div class="config-item"><span class="label">硬盘:</span> ${item.config.disk}GB</div>`;
        html += `<div class="config-item"><span class="label">带宽:</span> ${item.config.bandwidth}Mbps</div>`;
        html += '</div>';
        html += `<div class="config-price">预估价格: <strong>¥${item.config.price}/月</strong></div>`;
        html += '<a href="/server/" class="md-button md-button--primary">查看云厂商价格</a>';
        html += '</div>';
      });

      html += '</div>';
      html += `<p class="result-tip">以上配置为 ${scaleText[scale]} 场景推荐，价格为估算值</p>`;
      
      resultsContainer.innerHTML = html;
    });
  }
});
