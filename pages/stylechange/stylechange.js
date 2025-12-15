// pages/game/game.js
const app = getApp()
Page({
  data:{
    isExamine: "false",
    img1:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/stylechange1.jpg",//变换前的
    img2:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/stylechange2.png",//表示变换后的图像展示
    img3:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/compress1.jpg",//变换前的
    img4:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/compress2.jpg",//表示变换后的图像展示
    isProcessing: false
  },
  game1(){
    if (this.data.isProcessing) {
      wx.showToast({
        title: '正在处理中，请稍候',
        icon: 'none'
      });
      return;
    }

    let that = this;
    if (!that.data.img1) {
      wx.showToast({
        title: '请先上传图片',
        icon: 'none'
      });
      return;
    }

    this.setData({ isProcessing: true });

    wx.showLoading({
      title: '处理中，请等待',
    });

    // 获取图片的临时URL
    wx.cloud.getTempFileURL({
      fileList: [that.data.img1],
      success: res => {
        const tempUrl = res.fileList[0].tempFileURL;
        
        wx.request({
          url: 'https://www.lifengyun.online/style',
          method: 'post',
          data: {
            x: tempUrl
          },
          header: {
            'content-type': 'application/json'
          },
          success(res) {
            wx.hideLoading();
            if (res.statusCode === 200 && res.data) {
              wx.showToast({
                title: '水墨画创作成功',
                icon: 'success',
                duration: 3000
              });
              that.setData({
                img2: res.data,
                isProcessing: false
              });
            } else {
              wx.showToast({
                title: '处理失败，请重试',
                icon: 'error',
                duration: 2000
              });
              that.setData({ isProcessing: false });
            }
          },
          fail(err) {
            console.error('请求失败：', err);
            wx.hideLoading();
            wx.showToast({
              title: '服务器连接失败，请检查服务器是否启动',
              icon: 'error',
              duration: 2000
            });
            that.setData({ isProcessing: false });
          }
        });
      },
      fail(err) {
        console.error('获取临时URL失败：', err);
        wx.hideLoading();
        wx.showToast({
          title: '图片处理失败',
          icon: 'error',
          duration: 2000
        });
        that.setData({ isProcessing: false });
      }
    });
  },
  onShow: function () {
    wx.hideHomeButton()
    if (typeof this.getTabBar === 'function' &&
      this.getTabBar()) {
      this.getTabBar().setData({
        selected: 2
      })
    }
  },

  img1(){
    if (this.data.isProcessing) {
      return;
    }

    let that = this;
    wx.chooseImage({
     count: 1,
     sizeType: ['original', 'compressed'],
     sourceType: ['album', 'camera'],
     success (res) {
      console.log("选择成功！",res)
      that.uploadImg1(res.tempFilePaths[0]);
      }
    })
  },
  //上传图片
  uploadImg1(fileUrl){
    wx.showToast({
      title:'上传中',
      icon:'loading',
    })
    wx.cloud.uploadFile({
    //  cloudPath:new Date().getTime()+".png",// 上传至云端的路径
    cloudPath:'game/' + new Date().getTime() +'.png',
     filePath: fileUrl, // 小程序临时文件路径
     success: res => {
      wx.showToast({
        title:'上传成功',
        icon:'success',
      })
      // 返回文件 ID
      console.log("上传成功",res)
      this.setData({
        img1:res.fileID
       })
      },
      fail: console.error
    })
  },
  onLoad:function(options) {
    this.setData({
      isExamine:app.globalData.isExamine,
    })
  },
})