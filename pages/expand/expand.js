// pages/game/game.js
const app = getApp()
Page({
  data:{
    isExamine: "false",
    img1:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/tuozhan3.jpg",//变换前的
    img2:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/tuozhan4.jpeg",//表示变换后的图像展示
    img3:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/compress1.jpg",//变换前的
    img4:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/compress2.jpg"//表示变换后的图像展示

  },
  // game() {
  //   let that = this;
  //   wx.showLoading({ title: '处理中，请等待' });
    
  //   // 使用云API获取临时访问URL
  //   wx.cloud.getTempFileURL({
  //     fileList: [that.data.img1],
  //     success: res => {
  //       const imgUrl = res.fileList[0].tempFileURL;
  //       console.log('获取临时URL成功', imgUrl);
        
  //       wx.request({
  //         url: 'http://127.0.0.1:5000/kuotu',
  //         method: 'POST',
  //         data: { x: imgUrl },
  //         header: { 'content-type': 'application/json' },
  //         success: res => {
  //           wx.hideLoading();
  //           console.log('拓展成功', res.data);
  //           that.setData({ img2: res.data });
  //           wx.showToast({ title: '古画拓展成功', icon: 'success' });
  //         },
  //         fail: err => {
  //           wx.hideLoading();
  //           console.error('请求失败', err);
  //           wx.showToast({ title: '请求失败', icon: 'none' });
  //         }
  //       });
  //     },
  //     fail: err => {
  //       wx.hideLoading();
  //       console.error('获取临时URL失败', err);
  //       wx.showToast({ title: '获取图片失败', icon: 'none' });
  //     }
  //   });
  // },
 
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
     // url:'https://81.68.255.7/kuotu',
       url:'https://www.lifengyun.online/kuotu',
       method:'post',
       data:{
         x:getPathimg1(that.data.img1),
       },
       header: {
        'content-type': 'application/json' // 默认值
       },
       success (res) {
        wx.hideLoading();//停止加载动画
        console.log(res.data)
        wx.showToast({
          title:'古画拓展成功',
          icon:'success',
          duration:3000
        })
        that.setData({
          img2:res.data
        })
       },
       fail(err){
         console.log(err)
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