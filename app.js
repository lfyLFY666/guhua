App({
  globalData: {
    isExamine:true,
  },
  onLaunch: function () {
    wx.cloud.init({
      env:"cloud1-1gbrworc06b8e2a9",
      traceUser: true
    })
    var nowTime = Date.parse(new Date())
    var delineTime = Date.parse('2025-8-10')
    const accountInfo = wx.getAccountInfoSync();
    accountInfo.miniProgram.envVersion = 'release';
    if(nowTime > delineTime) {
      if(accountInfo.miniProgram.envVersion == 'release') {
      this.globalData.isExamine = false
    }
  }
}
})