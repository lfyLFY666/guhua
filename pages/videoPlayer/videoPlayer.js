Page({
  data: {
    videoUrl: ''
  },
  onLoad: function(options) {
    if (options.url) {
      this.setData({
        videoUrl: decodeURIComponent(options.url)
      })
    }
  }
}) 