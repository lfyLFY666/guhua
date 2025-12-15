// pages/product/product.js
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    isExamine: "",
    selectedImage: '', // 选中的图片路径
    selectedStyle: '1', // 选中的风格，默认青花瓷
    converting: false, // 是否正在转换
    resultImage: '', // 转换结果图片
    errorMessage: '', // 错误信息
    canConvert: false // 是否可以开始转换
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
   * 选择图片
   */
  chooseImage() {
    const that = this;
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success(res) {
        const tempFilePath = res.tempFiles[0].tempFilePath;
        that.setData({
          selectedImage: tempFilePath,
          resultImage: '', // 清空之前的结果
          errorMessage: '', // 清空错误信息
          canConvert: true // 可以开始转换
        });
      },
      fail(err) {
        console.error('选择图片失败:', err);
        that.setData({
          errorMessage: '选择图片失败，请重试'
        });
      }
    });
  },

  /**
   * 清除选中的图片
   */
  clearImage() {
    this.setData({
      selectedImage: '',
      resultImage: '',
      errorMessage: '',
      canConvert: false
    });
  },

  /**
   * 选择风格
   */
  selectStyle(e) {
    const style = e.currentTarget.dataset.style;
    this.setData({
      selectedStyle: style
    });
  },

  /**
   * 转换图片
   */
  convertImage() {
    if (!this.data.selectedImage || this.data.converting) {
      return;
    }

    this.setData({
      converting: true,
      errorMessage: ''
    });

    const that = this;

    // 上传图片并转换
    wx.uploadFile({
      url: 'https://www.lifengyun.online/part1/product_style',
      filePath: that.data.selectedImage,
      name: 'file',
      formData: {
        style: that.data.selectedStyle
      },
      success(res) {
        try {
          const data = JSON.parse(res.data);
          
          if (data.code === 200) {
            // 转换成功
            let resultImageUrl = '';
            
            // 查找返回的图片URL
            if (data.data && data.data.contents) {
              for (let content of data.data.contents) {
                if (content.content_type === 'image' && content.image_url) {
                  resultImageUrl = content.image_url;
                  break;
                }
              }
            }
            
            if (resultImageUrl) {
              that.setData({
                resultImage: resultImageUrl,
                converting: false
              });
              
              wx.showToast({
                title: '转换成功！',
                icon: 'success'
              });
            } else {
              that.setData({
                errorMessage: '转换成功但未获取到结果图片',
                converting: false
              });
            }
          } else {
            // 转换失败
            that.setData({
              errorMessage: data.message || '转换失败，请重试',
              converting: false
            });
          }
        } catch (e) {
          console.error('解析响应失败:', e);
          that.setData({
            errorMessage: '服务器响应格式错误',
            converting: false
          });
        }
      },
      fail(err) {
        console.error('上传失败:', err);
        that.setData({
          errorMessage: '网络请求失败，请检查网络连接',
          converting: false
        });
      }
    });
  },

  /**
   * 保存图片到相册
   */
  saveImage() {
    if (!this.data.resultImage) {
      return;
    }

    const that = this;
    
    // 先下载图片到本地
    wx.downloadFile({
      url: that.data.resultImage,
      success(res) {
        if (res.statusCode === 200) {
          // 保存到相册
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success() {
              wx.showToast({
                title: '保存成功',
                icon: 'success'
              });
            },
            fail(err) {
              console.error('保存失败:', err);
              if (err.errMsg.includes('auth deny')) {
                wx.showModal({
                  title: '提示',
                  content: '需要您授权保存图片到相册',
                  showCancel: false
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
          wx.showToast({
            title: '下载图片失败',
            icon: 'none'
          });
        }
      },
      fail(err) {
        console.error('下载失败:', err);
        wx.showToast({
          title: '下载图片失败',
          icon: 'none'
        });
      }
    });
  },

  /**
   * 分享结果
   */
  shareResult() {
    if (!this.data.resultImage) {
      return;
    }

    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    if (this.data.resultImage) {
      return {
        title: '我用AI将图片转换成了传统艺术风格！',
        path: '/pages/product/product',
        imageUrl: this.data.resultImage
      };
    }
    return {
      title: '图片风格转换工具',
      path: '/pages/product/product'
    };
  },

  /**
   * 用户分享到朋友圈
   */
  onShareTimeline() {
    if (this.data.resultImage) {
      return {
        title: '我用AI将图片转换成了传统艺术风格！',
        imageUrl: this.data.resultImage
      };
    }
    return {
      title: '图片风格转换工具'
    };
  }
})