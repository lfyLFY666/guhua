const app = getApp()
Page({
  
  data: {
      isExamine: "",
      img1:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/tuozhan3.jpg",//变换前的
    img2:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/tuozhan4.jpeg",//表示变换后的图像展示
    img3:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/compress1.jpg",//变换前的
    img4:"https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/static1/compress2.jpg",//表示变换后的图像展示

    //old
    
    imgList: ['https://nimg.ws.126.net/?url=http%3A%2F%2Fdingyue.ws.126.net%2F2025%2F0322%2Fd1490431j00stiuyv01bld000tr00jpm.jpg&thumbnail=660x2147483647&quality=80&type=jpg', 'https://img1.baidu.com/it/u=441791546,4227042070&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=868', 'https://img1.baidu.com/it/u=2101313875,3619992094&fm=253&fmt=auto&app=120&f=JPEG?w=500&h=1057'],
    navList: [{
        'src': 'https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/beijingyanse.png',
        'title': '宋体转化'
      },
      {
        'src': 'https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/huanlian.png',
        'title': '宋人换脸'
      },
      {
        'src': 'https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/tupianhuanlian.png',
        'title': 'AI创作'
      },
      {
        'src': 'https://guhua-buc-1324634892.cos.ap-shanghai.myqcloud.com/yijianhuanlianicon.png',
        'title': '知识魔盒'
      },
    ],
    dataList: [
      {
        'coverUrl': 'https://bkimg.cdn.bcebos.com/pic/9922720e0cf3d7cadf3f97d3f21fbe096a63a94e?x-bce-process=image/format,f_auto/resize,m_lfit,limit_1,h_306',
        'label': '热门',
        'colorClass': 'red-label',
        'title': '胶泥式活字印刷术由北宋发明家毕昇于11世纪发明。与毕昇同时代的沈括所著的《梦溪笔谈》记载了毕昇的这一创造性发明',
        'date': '202年6月23日',
        'brand': '宋代发明',
      },
      {
        'coverUrl': 'https://bkimg.cdn.bcebos.com/pic/960a304e251f95ca34d976f6cb177f3e67095246?x-bce-process=image/format,f_auto/resize,m_lfit,limit_1,h_828',
        'label': '热门',
        'colorClass': 'red-label',
        'title': '世界上最早的纸币出现于北宋前期四川地区。北宋的纸币有交子、钱引和小钞三种。 交子产生于四川，流通地区也主要是四川。',
        'date': '2023年4月23日',
        'brand': '宋代经济',
      },
      {
        'coverUrl': 'https://t11.baidu.com/it/fm=173&fmt=auto&h=291&img_JPEG=&s=6AA2CC4D9431AC645C94793B0300C048&u=3967927282%2C2740091942&w=600',
        'label': '热门',
        'colorClass': 'red-label',
        'title': '最为人所熟知的宋画，当然是张择端的《清明上河图》。它以精致的工笔描绘了清明时节北宋都城汴京的繁华热闹景象，从市郊到汴河再到都城汴京街景，高处鸟瞰、移步换景，现在是无人不知的国宝级文物。',
        'date': '2021年5月23日',
        'brand': '宋代画作',
      },
      {
        'coverUrl': 'https://bkimg.cdn.bcebos.com/pic/730e0cf3d7ca7bcbe110b98eb2096b63f624a82c?x-bce-process=image/format,f_auto/resize,m_lfit,limit_1,h_740',
        'label': '推荐',
        'title': '黄州寒食诗帖，是苏轼行书的代表作。这是一首遣兴的诗作，是 苏轼被贬黄州第三年的寒食节所发的人生之叹。诗写得苍凉多情，表达了 苏轼此时惆怅孤独的心情。',
        'date': '2023年8月23日',
        'brand': '宋代书法',
      },
      {
        'coverUrl': 'https://bkimg.cdn.bcebos.com/pic/9358d109b3de9c82d158883926d9970a19d8bc3ee577?x-bce-process=image/format,f_auto/quality,Q_70/resize,m_lfit,limit_1,w_536',
        'label': '经典',
        'title': '宋太祖赵匡胤（927年3月21日－976年11月14日 ），小名香孩儿 涿郡人 （一说保州 ），生于洛阳夹马营（今河南省洛阳市瀍河回族区东关）五代至北宋初年军事家、政治家、战略家，宋朝开国皇帝',
        'date': '2025年4月27日',
        'brand': '宋代皇帝',
      }
    ],
  
  },
  // 菜单
  navClick(e) {
    wx.showToast({
      title: '去功能区体验吧~',
    })
  },
  // 详情
  detailClick(e) {
    wx.showToast({
      title: e.currentTarget.dataset.item.title,
    })
  },

  onLoad:function(options) {
    this.setData({
      isExamine:app.globalData.isExamine,
    })
  },


// AI 悬浮框
gotoai() {
  wx.navigateTo({
    url: '/pages/ai/ai'
  })
}

})
