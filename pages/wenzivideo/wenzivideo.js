// pages/wordchangevideo/wordchangevideo.js
Page({
  data: {
    isExamine: "false",
    prompt: "", // 用户输入的提示词
    resolutionOptions: ["1280*720", "960*960", "720*1280", "1088*832", "832*1088"], // 分辨率选项
    sizeIndex: 0, // 当前选择的分辨率索引
    promptExtend: true, // 是否开启智能改写
    videoUrl: "", // 视频播放地址
    videoError: "" ,// 视频加载错误信息
    fullScreen: false // 是否全屏
  },

  // 监听提示词输入
  onPromptInput(e) {
    this.setData({
      prompt: e.detail.value
    });
  },

  // 监听分辨率选择变化
  onResolutionChange(e) {
    this.setData({
      sizeIndex: e.detail.value
    });
  },

  // 监听智能改写开关变化
  onSwitchChange(e) {
    this.setData({
      promptExtend: e.detail.value
    });
  },

  // 提交数据到后端
  onSubmit() {
    const { prompt, sizeIndex, promptExtend } = this.data;

    // 验证提示词是否为空
    if (!prompt.trim()) {
      wx.showToast({
        title: "提示词不能为空",
        icon: "none"
      });
      return;
    }

    // 获取分辨率对应的数字
    const sizeMap = {
      0: "1",
      1: "2",
      2: "3",
      3: "4",
      4: "5"
    };
    const size = sizeMap[sizeIndex];

    // 构造请求数据
    const requestData = {
      prompt: prompt,
      size: size,
      prompt_extend: promptExtend ? "y" : "n"
    };

    // 调用后端接口
    wx.request({
      url: "https://www.lifengyun.online/part1/generate_video", // 假设后端运行在本地 5000 端口
      method: "POST",
      header: {
        "Content-Type": "application/json"
      },
      data: requestData,
      success: (res) => {
        if (res.data && res.data.message === "视频生成成功") {
          wx.showToast({
            title: "视频生成成功",
            icon: "success"
          });
          this.setData({
            videoUrl: res.data.file_path,
            videoError: ""
          });
        } else {
          wx.showToast({
            title: "视频生成失败",
            icon: "none"
          });
        }
      },
      fail: (err) => {
        wx.showToast({
          title: "网络请求失败",
          icon: "none"
        });
        console.error("请求失败:", err);
      }
    });
  },
  onLoad:function(options) {
    this.setData({
      isExamine:app.globalData.isExamine,
    })
  },
  onVideoError(e) {
    console.error("视频加载错误:", e.detail.errMsg);
  },

  // 全屏变化事件处理
  onFullscreenChange(e) {
    const fullScreen = e.detail.fullScreen;
    if (fullScreen) {
      console.log("进入全屏模式");
      this.setData({
        fullScreen: true
      });
    } else {
      console.log("退出全屏模式");
      this.setData({
        fullScreen: false
      });
    }
  },

  // 手动控制视频全屏
  onPlayVideo() {
    const videoContext = wx.createVideoContext('myVideo', this);
    videoContext.requestFullScreen({ direction: 90 }); // 90 横屏，0 竖屏
  }  
});