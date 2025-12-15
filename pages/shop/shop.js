// pages/shop/shop.js
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    isExamine: "",
    img1:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/tuozhan3.jpg",//变换前的
    img2:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/tuozhan4.jpeg",//表示变换后的图像展示
    img3:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/compress1.jpg",//变换前的
    img4:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/compress2.jpg",//表示变换后的图像展示
    currentCategory: 'all', // 当前选中的商品分类
    searchKeyword: '', // 搜索关键词
    products: [
      {
        id: 1,
        title: '云水墨树叶书签',
        artist: '张艺',
        price: 299,
        image: 'https://img14.360buyimg.com/n1/s720x720_jfs/t1/264714/18/19013/160884/67ac486bF214f87d8/34be68deed7ea408.jpg.avif',
        category: 'craft'
      },
      {
        id: 2,
        title: '古风精美镂空金属书签',
        artist: '李工',
        price: 199,
        image: 'https://img13.360buyimg.com/n5/s720x720_jfs/t1/280266/40/5381/280769/67dbbe56F7597c959/cd8773e76d7e8ed5.jpg.avif',
        category: 'craft'
      },
      {
        id: 3,
        title: '节节高升手绳',
        artist: '王数',
        price: 29,
        image: 'https://img10.360buyimg.com/n5/s720x720_jfs/t1/226773/6/15449/142584/66164ab8F15911ab0/3064942d2f373f5e.jpg.avif',
        category: 'digital'
      },
      {
        id: 4,
        title: '文创礼品茶具',
        artist: '刘艺',
        price: 599,
        image: 'https://img14.360buyimg.com/n5/s720x720_jfs/t1/220742/29/39467/155168/6613a02fFd268346a/d78ab951f504f819.jpg.avif',
        category: 'craft'
      },
      {
        id: 5,
        title: '柿柿如意天气瓶风暴瓶',
        artist: '王数',
        price: 56,
        image: 'https://img13.360buyimg.com/n5/s720x720_jfs/t1/248293/3/27650/125784/67516828F01e7456b/4cfa2234afba2920.jpg.avif',
        category: 'digital'
      },
      {
        id: 6,
        title: '文创故宫雀绕花枝镜子',
        artist: '王数',
        price: 679,
        image: 'https://img12.360buyimg.com/n5/s720x720_jfs/t1/235976/30/17296/284375/66627fabFc27475a0/82e7bf418de97edf.jpg.avif',
        category: 'digital'
      },
      {
        id: 7,
        title: '壹纹钱铜雕画《光影睡莲》',
        artist: '王数',
        price: 1024,
        image: 'https://img11.360buyimg.com/n5/s720x720_jfs/t1/320072/32/6037/90580/683eab72Fb09bd66f/7a72779b44a47a82.jpg.avif',
        category: 'painting'
      },
      {
        id: 8,
        title: '文昌阁灯饰画',
        artist: '王数',
        price: 869,
        image: 'https://img11.360buyimg.com/n5/s720x720_jfs/t1/281709/11/28070/126836/680f4d48Fd54c8a07/23cb7d43e7f35e8a.jpg.avif',
        category: 'painting'
      },
      {
        id: 9,
        title: '博物馆瑞鹤图卷轴挂画',
        artist: '王数',
        price: 1239,
        image: 'https://img11.360buyimg.com/n5/s720x720_jfs/t1/210287/37/46063/314525/6735966dF701119c8/c66d81559161b5ab.jpg.avif',
        category: 'painting'
      },
      {
        id: 10,
        title: '古风创意扇形书灯diy',
        artist: '王数',
        price: 89,
        image: 'https://img11.360buyimg.com/n5/s720x720_jfs/t1/267903/28/5138/198608/67716280F8fc036a9/b32cc6fba6d2c691.jpg.avif',
        category: 'digital'
      }
    ],
    filteredProducts: [] // 过滤后的商品列表
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    this.setData({
      isExamine: app.globalData.isExamine,
      filteredProducts: this.data.products
    });
    console.log('shop页面加载，isExamine:', app.globalData.isExamine);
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
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  // 搜索输入框内容变化时触发
  onSearchInput: function(e) {
    const keyword = e.detail.value.toLowerCase();
    this.setData({
      searchKeyword: keyword
    });
    this.filterProducts(); // 执行商品过滤
  },

  // 切换商品分类时触发
  switchCategory: function(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({
      currentCategory: category
    });
    this.filterProducts(); // 执行商品过滤
  },

  // 商品过滤函数：根据分类和搜索关键词过滤商品
  filterProducts: function() {
    let filtered = this.data.products;
    
    // 按分类筛选
    if (this.data.currentCategory !== 'all') {
      filtered = filtered.filter(item => item.category === this.data.currentCategory);
    }
    
    // 按关键词搜索
    if (this.data.searchKeyword) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(this.data.searchKeyword) ||
        item.artist.toLowerCase().includes(this.data.searchKeyword)
      );
    }

    // 更新过滤后的商品列表
    this.setData({
      filteredProducts: filtered
    });
  },

  // 点击商品跳转到详情页
  goToDetail: function(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/pages/shop/detail/detail?id=' + id,
      fail: function(err) {
        console.error('跳转失败：', err);
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
      }
    });
  },

  // AI 悬浮框
gotoai() {
  wx.navigateTo({
    url: '/pages/product/product'
  })
}


})