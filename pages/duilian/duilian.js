// pages/duilian/duilian.js
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    isExamine: "",
    shanglian: '',
    xialian: '',
    hengpi: '',
    fontList: [
      { name: '楷书', value: 'writeKaiShu-2.ttf' },
      { name: '行书', value: 'writeXingShu.ttf' },
      { name: '行楷', value: 'writeXingKai.ttf' }
    ],
    paperList: [
      { name: '红宣', value: '1.jpg' },
      { name: '麻纸', value: '2.jpg' },
      { name: '粗纸', value: '3.jpg' }
    ],
    selectedFontIndex: 0,
    selectedPaperIndex: 0,
    imageUrl: '',
    isGenerating: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad:function(options) {
    this.setData({
      isExamine:app.globalData.isExamine,
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  onInputShanglian(e) {
    this.setData({ shanglian: e.detail.value });
  },

  onInputXialian(e) {
    this.setData({ xialian: e.detail.value });
  },

  onInputHengpi(e) {
    this.setData({ hengpi: e.detail.value });
  },

  onFontChange(e) {
    this.setData({ selectedFontIndex: e.detail.value });
  },

  onPaperChange(e) {
    this.setData({ selectedPaperIndex: e.detail.value });
  },

  onSubmit() {
    const { shanglian, xialian, hengpi, fontList, paperList, selectedFontIndex, selectedPaperIndex } = this.data;
    
    // 验证输入
    if (!shanglian || !xialian || !hengpi) {
      wx.showToast({ 
        title: '请填写完整内容', 
        icon: 'none',
        duration: 2000
      });
      return;
    }

    // 验证字数
    if (shanglian.length !== xialian.length) {
      wx.showToast({ 
        title: '上下联字数要相等', 
        icon: 'none',
        duration: 2000
      });
      return;
    }

    if (hengpi.length < 2 || hengpi.length > 10) {
      wx.showToast({ 
        title: '横批建议2-10个字', 
        icon: 'none',
        duration: 2000
      });
      return;
    }

    this.setData({ isGenerating: true });
    
    wx.showLoading({ 
      title: '正在生成...',
      mask: true
    });

    wx.request({
      url: 'https://www.lifengyun.online/part1/generate_duilian',
      method: 'POST',
      header: { 'content-type': 'application/json' },
      data: {
        shanglian,
        xialian,
        hengpi,
        font: fontList[selectedFontIndex].value,
        paper: paperList[selectedPaperIndex].value
      },
      success: (res) => {
        wx.hideLoading();
        this.setData({ isGenerating: false });
        
        if (res.data.image_url) {
          this.setData({ imageUrl: res.data.image_url });
          wx.showToast({ 
            title: '生成成功！', 
            icon: 'success',
            duration: 1500
          });
          
          // 滚动到结果区域
          wx.pageScrollTo({
            selector: '.result-section',
            duration: 500
          });
        } else {
          wx.showToast({ 
            title: res.data.error || '生成失败', 
            icon: 'none',
            duration: 3000
          });
        }
      },
      fail: (err) => {
        wx.hideLoading();
        this.setData({ isGenerating: false });
        console.error('请求失败:', err);
        wx.showToast({ 
          title: '网络请求失败', 
          icon: 'none',
          duration: 2000
        });
      }
    });
  },

  // 图片加载成功
  onImageLoad(e) {
    console.log('图片加载成功');
  },

  // 图片加载失败
  onImageError(e) {
    console.error('图片加载失败:', e);
    wx.showToast({ 
      title: '图片加载失败', 
      icon: 'none',
      duration: 2000
    });
  },

  // 保存图片
  onSaveImage() {
    const { imageUrl } = this.data;
    if (!imageUrl) {
      wx.showToast({ 
        title: '没有可保存的图片', 
        icon: 'none'
      });
      return;
    }

    wx.showLoading({ title: '保存中...' });
    
    // 下载图片到本地
    wx.downloadFile({
      url: imageUrl,
      success: (res) => {
        if (res.statusCode === 200) {
          // 保存到相册
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: () => {
              wx.hideLoading();
              wx.showToast({ 
                title: '保存成功', 
                icon: 'success'
              });
            },
            fail: (err) => {
              wx.hideLoading();
              console.error('保存失败:', err);
              if (err.errMsg.includes('auth deny')) {
                wx.showModal({
                  title: '提示',
                  content: '需要您授权保存图片到相册',
                  showCancel: false,
                  confirmText: '去设置',
                  success: () => {
                    wx.openSetting();
                  }
                });
              } else {
                wx.showToast({ 
                  title: '保存失败', 
                  icon: 'none'
                });
              }
            }
          });
        } else {
          wx.hideLoading();
          wx.showToast({ 
            title: '下载失败', 
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        wx.hideLoading();
        console.error('下载失败:', err);
        wx.showToast({ 
          title: '下载失败', 
          icon: 'none'
        });
      }
    });
  },

  // 分享图片
  onShareImage() {
    const { imageUrl, shanglian, xialian, hengpi } = this.data;
    if (!imageUrl) {
      wx.showToast({ 
        title: '没有可分享的图片', 
        icon: 'none'
      });
      return;
    }

    wx.showActionSheet({
      itemList: ['分享给朋友', '分享到朋友圈'],
      success: (res) => {
        if (res.tapIndex === 0) {
          // 分享给朋友
          wx.showToast({ 
            title: '请点击右上角分享', 
            icon: 'none',
            duration: 2000
          });
        } else if (res.tapIndex === 1) {
          // 分享到朋友圈
          wx.showToast({ 
            title: '请截图分享到朋友圈', 
            icon: 'none',
            duration: 2000
          });
        }
      }
    });
  }
})