// pages/wenzibox/wenzibox.js
const app = getApp()
Page({
  data: {
    isExamine: "",
    result: {},
    isLoading: false,
    error: '',
    stats: {
      totalOpened: 0,
      todayOpened: 0,
      streak: 0
    },
    dailyTip: '每日开启盲盒，积累文化知识，感受汉字之美！',
    calligraphyError: false  // 添加书法图片错误状态
  },

  onLoad: function (options) {
    console.log('页面加载');
    const app = getApp();
    this.setData({
      isExamine: app.globalData.isExamine,
    });
    this.loadStats();
    this.setDailyTip();
  },

  onShow: function() {
    // 页面显示时刷新统计数据
    this.loadStats();
  },

  loadStats: function() {
    // 从本地存储加载统计数据
    const stats = wx.getStorageSync('wenzibox_stats') || {
      totalOpened: 0,
      todayOpened: 0,
      streak: 0,
      lastOpenDate: ''
    };
    
    const today = new Date().toDateString();
    if (stats.lastOpenDate !== today) {
      // 新的一天，重置今日开启次数
      stats.todayOpened = 0;
    }
    
    this.setData({
      stats: {
        totalOpened: stats.totalOpened,
        todayOpened: stats.todayOpened,
        streak: stats.streak
      }
    });
  },

  setDailyTip: function() {
    const tips = [
      '每日开启盲盒，积累文化知识，感受汉字之美！',
      '汉字是中华文化的瑰宝，每一个字都有其独特的故事。',
      '书法艺术展现了汉字的韵律美，值得细细品味。',
      '诗词中的汉字承载着古人的智慧与情感。',
      '了解汉字背后的文化内涵，让学习更有趣！',
      '坚持每日学习，让文化传承成为习惯。'
    ];
    
    const today = new Date().getDate();
    const tipIndex = today % tips.length;
    
    this.setData({
      dailyTip: tips[tipIndex]
    });
  },

  updateStats: function() {
    const stats = wx.getStorageSync('wenzibox_stats') || {
      totalOpened: 0,
      todayOpened: 0,
      streak: 0,
      lastOpenDate: ''
    };
    
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
    
    stats.totalOpened += 1;
    
    if (stats.lastOpenDate === today) {
      // 今天已经开启过
      stats.todayOpened += 1;
    } else if (stats.lastOpenDate === yesterday) {
      // 昨天开启过，连续天数+1
      stats.todayOpened = 1;
      stats.streak += 1;
    } else {
      // 断开了，重置连续天数
      stats.todayOpened = 1;
      stats.streak = 1;
    }
    
    stats.lastOpenDate = today;
    
    wx.setStorageSync('wenzibox_stats', stats);
    
    this.setData({
      stats: {
        totalOpened: stats.totalOpened,
        todayOpened: stats.todayOpened,
        streak: stats.streak
      }
    });
  },
  openBox: function () {
    const that = this;
    
    // 清除之前的错误信息
    this.setData({
      error: '',
      isLoading: true,
      calligraphyError: false  // 重置书法图片错误状态
    });
    
    wx.request({
      url: "https://www.lifengyun.online/part1/open_box",
      method: 'POST',
      header: {
        'content-type': 'application/json'
      },
      data: {
        action: '开盲盒'
      },
      success(res) {
        that.setData({
          isLoading: false
        });
        
        if (res.statusCode === 200 && res.data && !res.data.error) {
          that.setData({
            result: res.data
          });
          // 更新统计数据
          that.updateStats();
          
          // 显示成功提示
          wx.showToast({
            title: '盲盒开启成功！',
            icon: 'success',
            duration: 2000
          });
        } else {
          that.setData({
            error: res.data.error || '盲盒获取失败，请稍后再试'
          });
        }
      },
      fail(err) {
        that.setData({
          isLoading: false,
          error: '网络请求失败，请检查网络连接'
        });
        console.error('请求失败:', err);
        
        wx.showToast({
          title: '网络连接失败',
          icon: 'error',
          duration: 2000
        });
      }
    });
  },

  // 添加书法图片加载错误处理
  onCalligraphyError: function(e) {
    console.log('书法图片加载失败:', e);
    console.log('图片URL:', this.data.result.calligraphy);
    
    this.setData({
      calligraphyError: true
    });
    
    wx.showToast({
      title: '书法图片加载失败',
      icon: 'none',
      duration: 2000
    });
  },

  // 添加书法图片加载成功处理
  onCalligraphyLoad: function(e) {
    console.log('书法图片加载成功:', e);
    console.log('图片URL:', this.data.result.calligraphy);
    
    this.setData({
      calligraphyError: false
    });
  },

  shareResult: function() {
    if (!this.data.result.hanzi) {
      wx.showToast({
        title: '请先开启盲盒',
        icon: 'none',
        duration: 2000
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

  collectHanzi: function() {
    if (!this.data.result.hanzi) {
      wx.showToast({
        title: '请先开启盲盒',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    const collections = wx.getStorageSync('hanzi_collections') || [];
    const currentHanzi = this.data.result.hanzi;
    
    // 检查是否已经收藏
    const isCollected = collections.some(item => item.hanzi === currentHanzi);
    
    if (isCollected) {
      wx.showToast({
        title: '已经收藏过了',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    // 添加到收藏
    collections.push({
      hanzi: currentHanzi,
      timestamp: Date.now(),
      poems: this.data.result.poems,
      facts: this.data.result.facts
    });
    
    wx.setStorageSync('hanzi_collections', collections);
    
    wx.showToast({
      title: '收藏成功！',
      icon: 'success',
      duration: 2000
    });
  },

  practiceWriting: function() {
    if (!this.data.result.hanzi) {
      wx.showToast({
        title: '请先开启盲盒',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    wx.showToast({
      title: '练习功能开发中',
      icon: 'none',
      duration: 2000
    });
    
    // 这里可以跳转到练习页面
    // wx.navigateTo({
    //   url: `/pages/practice/practice?hanzi=${this.data.result.hanzi}`
    // });
  },

  onShareAppMessage: function() {
    if (this.data.result.hanzi) {
      return {
        title: `今日汉字：${this.data.result.hanzi}`,
        desc: '一起来探索汉字之美吧！',
        path: '/pages/wenzibox/wenzibox'
      };
    }
    return {
      title: '文化盲盒 - 探索汉字之美',
      desc: '每一次开启，都是一次文化的邂逅',
      path: '/pages/wenzibox/wenzibox'
    };
  },

  onShareTimeline: function() {
    if (this.data.result.hanzi) {
      return {
        title: `今日汉字：${this.data.result.hanzi} - 文化盲盒`,
        query: ''
      };
    }
    return {
      title: '文化盲盒 - 探索汉字之美',
      query: ''
    };
  }
});