const app = getApp()
Page({
  data: {
    isExamine: "",
    searchText: '',
    isSearching: false,
    // 卡片数据
    cardList: [
      {
        image: "http://img.seelishi.com/renwu/wentianxiang_oJK1s3.jpg",
        title: "文天祥",
        desc: "此天之祥，乃宋之瑞也",
        btnText: "了解更多",
        targetPage: "/pages/people1/people1"
      },
      {
        image: "http://img.seelishi.com/renwu/fanzhongyan_56LPqn.jpg",
        title: "范仲淹",
        desc: "先天下之忧而忧",
        btnText: "了解更多",
        targetPage: "/pages/people2/people2"
      },
      {
        image: "http://img.seelishi.com/renwu/chenghao_llvKXv.jpg",
        title: "程颢",
        desc: "北宋理学家、洛学代表人物",
        btnText: "了解更多",
        targetPage: "/pages/people3/people3"
      }
    ],
    displayList: [] // 用于显示的列表
  },

 
  onLoad: function(options) {
    // 初始化时显示所有卡片
    this.setData({
      isExamine:app.globalData.isExamine,
      displayList: this.data.cardList
    });
  },

  // 搜索输入处理函数
  onSearchInput: function(e) {
    const searchText = e.detail.value.toLowerCase();
    this.setData({
      searchText: searchText,
      isSearching: searchText.length > 0
    });
    
    if (searchText.length > 0) {
      // 过滤卡片列表
      const filteredList = this.data.cardList.filter(card => {
        return card.title.toLowerCase().includes(searchText) || 
               card.desc.toLowerCase().includes(searchText);
      });

      this.setData({
        displayList: filteredList
      });
    } else {
      // 搜索框为空时显示所有卡片
      this.setData({
        displayList: this.data.cardList
      });
    }
  },

  // 按钮点击事件
  handleBtnTap(e) {
    const index = e.currentTarget.dataset.index;
    const targetPage = this.data.displayList[index].targetPage;
    
    // 跳转到对应的详情页
    wx.navigateTo({
      url: targetPage
    });
  },

  // 卡片点击事件
  openDetail(e) {
    const index = e.currentTarget.dataset.index;
    const targetPage = this.data.displayList[index].targetPage;
    
    wx.navigateTo({
      url: targetPage
    });
  },

  // 搜索结果点击事件
  navigateToDetail: function(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/people${id}/people${id}`
    });
  }
});