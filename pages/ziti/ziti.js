const app = getApp();

Page({
  data: {
    isExamine: "",
    resolutionOptions: ["宋体", "金文", "隶书", "甲骨文", "小篆"],
    sizeIndex: 0, // 当前选择的字体索引
    uploadedImage: '', // 用户上传的图片路径
    processedImage: '' // 处理后的图片路径
  },
  onLoad:function(options) {
    this.setData({
      isExamine:app.globalData.isExamine,
    })
  },
  // 监听字体选择变化
  onResolutionChange(e) {
    this.setData({
      sizeIndex: e.detail.value
    });
  },

  // 选择图片
  chooseImage() {
    const that = this;
    wx.chooseImage({
      count: 1, // 只允许选择一张图片
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success(res) {
        const tempFilePaths = res.tempFilePaths;
        that.setData({
          uploadedImage: tempFilePaths[0]
        });
      }
    });
  },

  // 处理图片
  processImage() {
    const that = this;
    const { uploadedImage, sizeIndex } = this.data;

    if (!uploadedImage) {
      wx.showToast({
        title: '请先上传图片',
        icon: 'none'
      });
      return;
    }

    const sizeMap = {
      0: "1",
      1: "2",
      2: "3",
      3: "4",
      4: "5"
    };
    const size = sizeMap[sizeIndex];

    console.log("前端发送 size（数字）:", size); // 调试信息

    wx.uploadFile({
      url: 'https://www.lifengyun.online/part1/process',
      filePath: uploadedImage,
      name: 'file',
      formData: { size: size },
      success(res) {
        console.log('后端返回的内容:', res.data); // 调试信息
        try {
          const data = JSON.parse(res.data);
          // 正确获取图片地址
          const imgUrl = data.output_path && data.output_path.result_url;
          if (imgUrl) {
            that.setData({
              processedImage: imgUrl
            });
            wx.showToast({
              title: '处理成功',
              icon: 'success'
            });
          } else {
            wx.showToast({
              title: '处理失败: ' + (data.error || '未知错误'),
              icon: 'none'
            });
          }
        } catch (e) {
          wx.showToast({
            title: '返回数据格式错误',
            icon: 'none'
          });
        }
      },
      fail(err) {
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        });
      }
    });
  }
});
