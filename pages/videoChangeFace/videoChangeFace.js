const app = getApp()
Page({
  data:{
    isExamine: "false",
    img1:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/vidiofacechange2.mp4",//变换前上传视频
    img2:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/vidiofacechange3.mp4",//表示变换后的视频展示，初始为空
    img3:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/vidiofacechange1.jpg",//表示变换前上传的图片
    img4:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/compress1.jpg",//变换前的
    img5:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/compress2.jpg",//表示变换后的图像展示
    videoLoaded: false, // 视频是否加载成功
    videoError: false,   // 视频是否加载失败
    videoTitle: "变换后的视频", // 视频标题
    showVideoLink: false, // 是否显示视频链接
    videoUrl: "" // 视频URL
  },
  game(){
    let that = this;
    function getPathimg1(fileID){
      var filename=fileID.substring(fileID.lastIndexOf("/")+1)
      console.log(filename);
      var rootpath="https://636c-cloud1-1gbrworc06b8e2a9-1346576816.tcb.qcloud.la/game/"
    
      console.log(rootpath+filename)
      return rootpath+filename
    }
    console.log(that.data.img1)
    wx.showLoading({//加载动画
      title: '处理中，请等待',
    })
     wx.request({//发出请求
      url:'https://www.lifengyun.online/faceVideo',
       method:'post',
       data:{
         x:getPathimg1(that.data.img1),
         y:getPathimg1(that.data.img3)
       },
       header: {
        'content-type': 'application/json' // 默认值
       },
       success (res) {
        wx.hideLoading();//停止加载动画
        console.log('完整响应数据:', res)
        console.log('响应数据内容:', res.data)
        
        // 检查响应格式
        if (res.data && res.data.code === 200) {
          // 新格式：JSON响应
          const videoUrl = res.data.data
          console.log('设置视频URL:', videoUrl)
          
          wx.showToast({
            title:'视频换脸成功',
            icon:'success',
            duration:3000
          })
          
          that.setData({
            img2: videoUrl,
            videoUrl: videoUrl,
            videoLoaded: false,
            videoError: false,
            showVideoLink: false
          })
          
          // 验证数据是否正确设置
          console.log('设置后的img2:', that.data.img2)
          
          // 延迟检查视频是否加载成功
          setTimeout(() => {
            if (!that.data.videoLoaded && !that.data.videoError) {
              console.log('视频可能加载失败，显示链接选项')
              that.setData({
                showVideoLink: true
              })
            }
          }, 3000)
        } else if (typeof res.data === 'string') {
          // 旧格式：直接返回URL字符串
          console.log('设置视频URL:', res.data)
          
          wx.showToast({
            title:'视频换脸成功',
            icon:'success',
            duration:3000
          })
          
          that.setData({
            img2: res.data,
            videoUrl: res.data,
            videoLoaded: false,
            videoError: false,
            showVideoLink: false
          })
          
          // 验证数据是否正确设置
          console.log('设置后的img2:', that.data.img2)
          
          // 延迟检查视频是否加载成功
          setTimeout(() => {
            if (!that.data.videoLoaded && !that.data.videoError) {
              console.log('视频可能加载失败，显示链接选项')
              that.setData({
                showVideoLink: true
              })
            }
          }, 3000)
        } else {
          // 错误处理
          console.error('响应格式错误:', res.data)
          wx.showToast({
            title: res.data.message || '处理失败',
            icon: 'error',
            duration: 3000
          })
        }
      },
       fail(err){
         console.log(err)
         wx.hideLoading();
         wx.showToast({
           title: '处理失败',
           icon: 'error',
           duration: 3000
         })
       }
     })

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
    let that = this;
    console.log("点击上传")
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
        img3:res.fileID
       })
      },
      fail: console.error
    })
  },

  video1(){
    let that = this;
    console.log("点击上传")
    wx.chooseMedia({
      count: 1,
      mediaType: ['image','video'],
      sourceType: ['album', 'camera'],
      maxDuration: 600,
      camera: 'back',
      success(res) {
        console.log("选择成功！",res)
        console.log(res.tempFiles[0].tempFilePath)
        that.uploadvideo1(res.tempFiles[0].tempFilePath)
      }
    })
  },
  //上传视频
  uploadvideo1(fileUrl){
    wx.showToast({
      title:'上传中',
      icon:'loading',
    })
    wx.cloud.uploadFile({
    //  cloudPath:new Date().getTime()+".png",// 上传至云端的路径
    cloudPath:'game/' + new Date().getTime() +'.mp4',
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
  videoError(e) {
    console.log('视频加载错误:', e.detail)
    this.setData({
      videoError: true,
      videoLoaded: false
    })
    
    // 根据不同的错误类型提供不同的处理方案
    if (e.detail.errMsg && e.detail.errMsg.includes('DEMUXER_ERROR_NO_SUPPORTED_STREAMS')) {
      this.setData({
        showVideoLink: true
      })
      
      wx.showModal({
        title: '视频格式提示',
        content: '当前视频格式可能不被小程序支持，已为您提供视频链接，可在浏览器中查看。建议使用H.264编码的视频文件。',
        showCancel: true,
        cancelText: '知道了',
        confirmText: '查看链接',
        success: (res) => {
          if (res.confirm) {
            this.openVideoLink()
          }
        }
      })
    } else if (e.detail.errMsg && e.detail.errMsg.includes('NETWORK_ERROR')) {
      wx.showModal({
        title: '网络错误',
        content: '视频加载失败，可能是网络问题。请检查网络连接后重试。',
        showCancel: true,
        cancelText: '取消',
        confirmText: '重试',
        success: (res) => {
          if (res.confirm) {
            // 重试加载视频
            this.setData({
              videoError: false,
              videoLoaded: false
            })
            // 触发视频重新加载
            setTimeout(() => {
              this.setData({
                img2: this.data.img2 + '?t=' + Date.now()
              })
            }, 1000)
          }
        }
      })
    } else if (e.detail.errMsg && e.detail.errMsg.includes('MEDIA_ERR_SRC_NOT_SUPPORTED')) {
      wx.showModal({
        title: '视频格式不支持',
        content: '当前视频格式不被小程序支持。已为您提供视频链接，可在浏览器中查看。',
        showCancel: true,
        cancelText: '知道了',
        confirmText: '查看链接',
        success: (res) => {
          if (res.confirm) {
            this.openVideoLink()
          }
        }
      })
    } else {
      wx.showToast({
        title: '视频加载失败',
        icon: 'error',
        duration: 3000
      })
    }
  },
  
  videoLoad(e) {
    console.log('视频加载成功:', e.detail)
    this.setData({
      videoLoaded: true,
      videoError: false,
      showVideoLink: false
    })
  },

  videoPlay(e) {
    console.log('视频开始播放:', e.detail)
  },

  // 显示视频链接
  showVideoLink() {
    this.setData({
      showVideoLink: true,
      videoError: false
    })
  },
 
  // 打开视频链接
  openVideoLink() {
    if (this.data.videoUrl) {
      // 复制链接到剪贴板
      wx.setClipboardData({
        data: this.data.videoUrl,
        success: function() {
          wx.showToast({
            title: '视频链接已复制',
            icon: 'success'
          })
        }
      })
      
      // 尝试在浏览器中打开
      wx.showModal({
        title: '查看视频',
        content: '视频链接已复制到剪贴板，请在浏览器中打开查看',
        showCancel: false,
        confirmText: '知道了'
      })
    }
  }
})