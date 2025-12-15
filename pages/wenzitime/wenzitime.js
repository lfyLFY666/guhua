const app = getApp()
Page({
  data: {
    isExamine: "",
    inputValue: '',  // 存储用户输入的字符
    imageUrl: '',     // 存储后端返回的图片地址
    isGenerating: false, // 生成状态
    imageLoaded: false, // 图片加载状态
    selectedStyle: 'ancient', // 选中的样式
    styleNames: {
      'ancient': '古代风格',
      'modern': '现代风格', 
      'artistic': '艺术风格',
      'calligraphy': '书法风格'
    },
    generateTime: '', // 生成时间
    historyList: [], // 历史记录
    imgUrl: '',
    loading: false,
  },

  onLoad: function(options) {
    console.log('页面加载');
    this.setData({
      isExamine: app.globalData.isExamine,
    });
    this.loadHistoryData();
  },

  onShow: function() {
    // 页面显示时刷新历史记录
    this.loadHistoryData();
  },

  // 监听输入框变化
  handleInput(e) {
    console.log("输入事件:", e.detail.value);
    let value = e.detail.value.trim();

    if (value.length > 1) {
      value = value.slice(0, 1); // 只保留一个字符
    }

    this.setData({
      inputValue: value
    });
  },

  // 监听输入框失焦，确保数据更新
  handleBlur(e) {
    console.log("输入框失去焦点，最终值:", e.detail.value);
    this.setData({
      inputValue: e.detail.value.trim().slice(0, 1)
    });
  },

  // 选择样式
  selectStyle(e) {
    const style = e.currentTarget.dataset.style;
    this.setData({
      selectedStyle: style
    });
    
    wx.showToast({
      title: `已选择${this.data.styleNames[style]}`,
      icon: 'success',
      duration: 1500
    });
  },

  // 生成图片
  handleGenerate() {
    setTimeout(() => {  // 确保 inputValue 已更新
      const { inputValue, selectedStyle } = this.data;
      console.log("handleGenerate 获取的 inputValue:", inputValue);

      if (!inputValue) {
        wx.showToast({
          title: '请输入一个字',
          icon: 'none'
        });
        return;
      }

      this.setData({
        isGenerating: true,
        imageLoaded: false
      });

      // 访问后端生成图片
      wx.request({
        url: 'https://www.lifengyun.online/part1/generate_timeline',
        method: 'POST',
        header: {
          'content-type': 'application/json'
        },
        data: { 
          text: inputValue,
          style: selectedStyle
        },
        success: (res) => {
          console.log("后端返回:", res);
          if (res.data && res.data.image_url) {  // 确保字段正确
            this.setData({
              imageUrl: res.data.image_url,  // 这里匹配后端的字段
              isGenerating: false,
              generateTime: this.formatTime(new Date()),
              imageLoaded: false // 新图片，重置加载状态
            });
            
            // 添加到历史记录
            this.addToHistory(inputValue, res.data.image_url);
            
            wx.showToast({
              title: '生成成功！',
              icon: 'success',
              duration: 2000
            });
          } else {
            this.setData({
              isGenerating: false
            });
            wx.showToast({
              title: '生成失败，请重试',
              icon: 'none'
            });
          }
        },
        fail: (err) => {
          console.log("请求失败:", err);
          this.setData({
            isGenerating: false
          });
          wx.showToast({
            title: '网络错误，请检查后端服务',
            icon: 'none'
          });
        }
      });
    }, 100);
  },

  // 设置图片地址时，记得设置 loading: true
  setImage(url) {
    this.setData({ imgUrl: url, loading: true });
  },
  // 图片加载完成
  onImageLoad() {
    this.setData({ imageLoaded: true });
  },
  // 图片加载失败
  onImageError() {
    this.setData({ imageLoaded: false });
    wx.showToast({ title: '图片加载失败', icon: 'none' });
  },

  // 预览图片
  previewImage() {
    if (this.data.imageUrl) {
      wx.previewImage({
        urls: [this.data.imageUrl],
        current: this.data.imageUrl
      });
    }
  },

  // 保存图片
  saveImage() {
    if (!this.data.imageUrl) {
      wx.showToast({
        title: '请先生成图片',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({
      title: '保存中...'
    });

    wx.downloadFile({
      url: this.data.imageUrl,
      success: (res) => {
        wx.saveImageToPhotosAlbum({
          filePath: res.tempFilePath,
          success: () => {
            wx.hideLoading();
            wx.showToast({
              title: '保存成功',
              icon: 'success'
            });
          },
          fail: () => {
            wx.hideLoading();
            wx.showToast({
              title: '保存失败',
              icon: 'none'
            });
          }
        });
      },
      fail: () => {
        wx.hideLoading();
        wx.showToast({
          title: '下载失败',
          icon: 'none'
        });
      }
    });
  },

  // 分享图片
  shareImage() {
    if (!this.data.imageUrl) {
      wx.showToast({
        title: '请先生成图片',
        icon: 'none'
      });
      return;
    }

    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
    
    wx.showToast({
      title: '分享功能已开启',
      icon: 'success',
      duration: 1500
    });
  },

  // 加载历史记录
  loadHistoryData() {
    const history = wx.getStorageSync('wenzitime_history') || [];
    this.setData({
      historyList: history
    });
  },

  // 添加到历史记录
  addToHistory(char, imageUrl) {
    const history = wx.getStorageSync('wenzitime_history') || [];
    
    // 检查是否已存在
    const existingIndex = history.findIndex(item => item.char === char);
    if (existingIndex !== -1) {
      // 更新现有记录
      history[existingIndex].imageUrl = imageUrl;
      history[existingIndex].time = new Date().toISOString();
    } else {
      // 添加新记录
      history.unshift({
        char: char,
        imageUrl: imageUrl,
        time: new Date().toISOString()
      });
    }
    
    // 限制历史记录数量
    if (history.length > 20) {
      history.splice(20);
    }
    
    wx.setStorageSync('wenzitime_history', history);
    this.setData({
      historyList: history
    });
  },

  // 加载历史记录项
  loadHistoryItem(e) {
    const index = e.currentTarget.dataset.index;
    const item = this.data.historyList[index];
    
    this.setData({
      inputValue: item.char,
      imageUrl: item.imageUrl,
      generateTime: this.formatTime(new Date(item.time))
    });
    
    wx.showToast({
      title: '已加载历史记录',
      icon: 'success',
      duration: 1500
    });
  },

  // 清空历史记录
  clearHistory() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有历史记录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('wenzitime_history');
          this.setData({
            historyList: []
          });
          wx.showToast({
            title: '已清空历史记录',
            icon: 'success'
          });
        }
      }
    });
  },

  // 格式化时间
  formatTime(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hour}:${minute}`;
  },

  // 分享到聊天
  onShareAppMessage() {
    if (this.data.imageUrl) {
      return {
        title: `AI生成的艺术字：${this.data.inputValue}`,
        desc: '使用文字时光机，让汉字展现不同时代的魅力！',
        path: '/pages/wenzitime/wenzitime',
        imageUrl: this.data.imageUrl
      };
    }
    return {
      title: '文字时光机 - AI文字艺术',
      desc: '让汉字穿越时光，展现不同时代的魅力',
      path: '/pages/wenzitime/wenzitime'
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    if (this.data.imageUrl) {
      return {
        title: `AI生成的艺术字：${this.data.inputValue} - 文字时光机`,
        query: '',
        imageUrl: this.data.imageUrl
      };
    }
    return {
      title: '文字时光机 - AI文字艺术',
      query: ''
    };
  }
});
