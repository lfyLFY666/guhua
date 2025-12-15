// pages/writevideo/writevideo.js
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    isExamine: "",
    inputValue: '',
    videoUrl: '',
    errorMsg: '',
    isLoading: false,
    videoLoaded: false,
    videoPlaying: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    // 页面加载时的初始化
    console.log('writevideo页面加载');
    console.log('初始data:', this.data);
    
    this.setData({
      isExamine: app.globalData.isExamine,
    });
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function() {
    // 创建视频上下文
    this.setData({
      videoContext: wx.createVideoContext('videoPlayer')
    });
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function() {
    // 页面显示时的处理
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function() {
    // 页面隐藏时的处理
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function() {
    // 页面卸载时的清理工作
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {
    return {
      title: '汉字书写视频查询 - 学习汉字书写的好帮手',
      path: '/pages/writevideo/writevideo',
      desc: '输入汉字，查看书写视频，轻松学习汉字书写'
    };
  },

  onInput: function (e) {
    console.log('onInput被调用，输入值:', e.detail.value);
    console.log('输入事件详情:', e);
    const value = e.detail.value;
    // 只允许输入一个汉字
    if (value.length > 1) {
      console.log('输入超过1个字符，截取第一个字符');
      this.setData({
        inputValue: value.charAt(0)
      });
    } else {
      console.log('设置输入值:', value);
      this.setData({
        inputValue: value,
        errorMsg: '' // 清除之前的错误信息
      });
    }
    
    // 验证数据是否正确设置
    setTimeout(() => {
      console.log('设置后的inputValue:', this.data.inputValue);
    }, 100);
  },

  // 键盘事件处理
  onConfirm: function (e) {
    const value = e.detail.value.trim();
    if (value && value.length === 1 && /[\u4e00-\u9fa5]/.test(value)) {
      this.searchVideo(value);
    }
  },

  onSearch: function() {
    console.log('onSearch被调用，当前输入值:', this.data.inputValue);
    const word = this.data.inputValue.trim();
    
    if (!word) {
      this.setData({
        errorMsg: '请输入一个汉字',
        videoUrl: ''
      });
      return;
    }

    if (word.length !== 1) {
      this.setData({
        errorMsg: '请只输入一个汉字',
        videoUrl: ''
      });
      return;
    }

    // 检查是否为汉字
    const hanziRegex = /[\u4e00-\u9fa5]/;
    if (!hanziRegex.test(word)) {
      this.setData({
        errorMsg: '请输入有效的汉字',
        videoUrl: ''
      });
      return;
    }

    console.log('开始搜索视频，汉字:', word);
    this.searchVideo(word);
  },

  searchVideo: function(word) {
    console.log('searchVideo被调用，参数:', word);
    this.setData({
      isLoading: true,
      errorMsg: '',
      videoUrl: '',
      videoLoaded: false
    });

    wx.request({
      url: 'https://www.lifengyun.online/part1/get_word_video',
      method: 'POST',
      header: {
        'content-type': 'application/json'
      },
      data: {
        word: word
      },
      success: (res) => {
        console.log('API响应:', res.data);
        
        if (res.statusCode === 200) {
          if (res.data.video_url) {
            this.setData({
              videoUrl: res.data.video_url,
              errorMsg: '',
              isLoading: false
            });
            wx.showToast({
              title: '视频加载成功',
              icon: 'success',
              duration: 2000
            });
          } else {
            this.setData({
              errorMsg: res.data.error || '未找到对应视频',
              videoUrl: '',
              isLoading: false
            });
          }
        } else {
          this.setData({
            errorMsg: res.data.error || '请求失败',
            videoUrl: '',
            isLoading: false
          });
        }
      },
      fail: (err) => {
        console.error('请求失败:', err);
        this.setData({
          errorMsg: '网络请求失败，请检查网络连接',
          videoUrl: '',
          isLoading: false
        });
        wx.showToast({
          title: '网络错误',
          icon: 'error',
          duration: 2000
        });
      }
    });
  },
  
  onVideoLoad: function(e) {
    console.log('视频加载完成:', e);
    this.setData({
      videoLoaded: true
    });
  },

  onVideoError: function(e) {
    console.error('视频播放错误:', e);
    this.setData({
      errorMsg: '视频播放失败，请稍后重试',
      videoLoaded: false
    });
    wx.showToast({
      title: '视频播放失败',
      icon: 'error',
      duration: 2000
    });
  },

  onVideoPlay: function(e) {
    console.log('视频开始播放:', e);
    this.setData({
      videoPlaying: true
    });
  },

  onVideoPause: function(e) {
    console.log('视频暂停:', e);
    this.setData({
      videoPlaying: false
    });
  },

  onVideoEnded: function(e) {
    console.log('视频播放结束:', e);
    this.setData({
      videoPlaying: false
    });
  },

  onVideoTimeUpdate: function(e) {
    // 可以在这里处理播放进度更新
    // console.log('播放进度:', e.detail.currentTime);
  },

  onVideoWaiting: function(e) {
    console.log('视频缓冲中:', e);
    wx.showLoading({
      title: '视频缓冲中...'
    });
  },

  onVideoCanPlay: function(e) {
    console.log('视频可以播放:', e);
    wx.hideLoading();
  },

  onVideoCanPlayThrough: function(e) {
    console.log('视频可以流畅播放:', e);
    wx.hideLoading();
  }
})