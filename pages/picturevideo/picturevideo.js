const app = getApp()
Page({
  data: {
    isExamine: "false",
    description: "", // 描述文本
    imageUrl: "", // 图片URL
    videoUrl: "", // 视频URL
  },

  // 输入框内容变化
  onInput(e) {
    this.setData({
      description: e.detail.value,
    });
  },

  // 选择图片
  chooseImage() {
    wx.chooseImage({
      count: 1,
      sizeType: ["compressed"],
      sourceType: ["album", "camera"],
      success: (res) => {
        this.setData({
          imageUrl: res.tempFilePaths[0],
        });
      },
    });
  },
  onLoad:function(options) {
    this.setData({
      isExamine:app.globalData.isExamine,
    })
  },
  // 提交数据
  onSubmit() {
    const { description, imageUrl } = this.data;
  
    if (!description || !imageUrl) {
      wx.showToast({
        title: "请填写描述并上传图片",
        icon: "none",
      });
      return;
    }
  
    // 显示加载中
    wx.showLoading({
      title: "视频正在生成中...",
    });
  
    // 上传文件到后端
    wx.uploadFile({
      url: "https://www.lifengyun.online/part1/picturevideo", // 替换为你的 Flask 服务器地址
      filePath: imageUrl,
      name: "image",
      formData: {
        description: description,
      },
      timeout:600000,
      success: (res) => {
        if (res.statusCode === 200) {
          const data = JSON.parse(res.data);
          this.setData({
            videoUrl: data.video_url,
          });
          wx.showToast({
            title: "视频生成成功",
            icon: "success",
          });
        } else {
          wx.showToast({
            title: "视频生成失败",
            icon: "none",
          });
        }
      },
      fail: (err) => {
        console.error("上传失败，错误信息:", err); // 打印错误信息
        wx.showToast({
          title: "请求失败，请重试",
          icon: "none",
        });
      },
      complete: () => {
        wx.hideLoading();
      },
    });
  }
});