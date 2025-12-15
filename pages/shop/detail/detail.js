const app = getApp()
Page({
  data: {
    isExamine: "false",
    product: null
    
  },
  
  onLoad: function(options) {
    // 获取商品ID
    const productId = options.id;

    
    // 模拟商品数据
    const productData = {
      id: productId,
      title: '云水墨树叶书签',
      artist: '张艺',
      price: 299,
      image: 'https://img14.360buyimg.com/n1/s720x720_jfs/t1/264714/18/19013/160884/67ac486bF214f87d8/34be68deed7ea408.jpg.avif',
      description: '这是一款独特的云水墨树叶书签，采用传统水墨画技法，将树叶的纹理与云纹完美结合。每一片书签都是手工绘制，独一无二。适合作为礼物送给喜欢阅读的朋友。',
      artistInfo: '张艺，毕业于中央美术学院，专注于传统水墨画创作。作品曾多次在国内外艺术展览中展出，擅长将传统元素与现代设计相结合。'
    };
    this.setData({
          isExamine:app.globalData.isExamine,
        })
    // 设置页面数据
    this.setData({
      product: productData
    });

    // 设置页面标题
    wx.setNavigationBarTitle({
      title: productData.title
    });
  },

  // 处理购买按钮点击
  handleBuy: function() {
    wx.showModal({
      title: '购买提示',
      content: '确定要购买该商品吗？',
      success: (res) => {
        if (res.confirm) {
          // 这里添加购买逻辑
          wx.showToast({
            title: '购买成功',
            icon: 'success'
          });
        }
      }
    });
  },

  // 处理联系客服按钮点击
  handleContact: function(e) {
    console.log('联系客服', e.detail);
  },
  
}); 