const app = getApp()
Page({
  data: {
    isExamine: "false",
    messages: [],       // 消息列表
    inputText: '',      // 输入内容
    fileIds: [],        // 当前文件ID列表
    conversationId: null, // 当前会话ID
    uploading: false,   // 上传状态
    scrollTop: 0,       // 滚动位置
    scrollId: '',       // 滚动锚点ID
    aiAvatar: '/tabimages/active-my.png',  // AI头像
    userAvatar: '/tabimages/active-my.png',  // 用户头像
    loadingAnim: false  // 加载动画状态
  },
  onLoad:function(options) {
    this.setData({
      isExamine:app.globalData.isExamine,
    })
  },
  // 文件上传处理
  uploadFile() {
    const that = this;
    wx.chooseMessageFile({
      count: 1,
      success(res) {
        const file = res.tempFiles[0];
        if (file.size > 5 * 1024 * 1024) {
          wx.showToast({ title: '文件大小不能超过5MB', icon: 'none' });
          return;
        }

        that.setData({ uploading: true });
        
        // 生成临时消息
        const tempMsg = {
          type: 'image',
          content: file.path,
          isUser: true,
          status: 'uploading',
          id: 'file-' + Date.now(),
          avatar: that.data.userAvatar
        };
        
        that.addMessage(tempMsg);

        wx.uploadFile({
          url: 'https://www.lifengyun.online/part1/ai_upload_file',
          filePath: file.path,
          name: 'file',
          formData: {
            conversation_id: that.data.conversationId || ''
          },
          success(res) {
            const data = JSON.parse(res.data);
            if (data.id) {
              that.updateMessageStatus(tempMsg.id, {
                status: 'success',
                fileId: data.id
              });
              that.setData({
                fileIds: [...that.data.fileIds, data.id],
                conversationId: data.conversation_id
              });
            }
          },
          fail() {
            that.updateMessageStatus(tempMsg.id, { status: 'error' });
          },
          complete() {
            that.setData({ uploading: false });
          }
        });
      }
    });
  },

  // 发送消息处理
  sendMessage() {
    const { inputText, fileIds, conversationId } = this.data;
    if (!inputText.trim() && fileIds.length === 0) return;

    // 检查上传状态
    if (this.data.messages.some(msg => msg.status === 'uploading')) {
      wx.showToast({ title: '请等待文件上传完成', icon: 'none' });
      return;
    }

    // 添加用户消息
    if (inputText.trim()) {
      this.addMessage({
        type: 'text',
        content: inputText,
        isUser: true,
        avatar: this.data.userAvatar
      });
    }

    // 添加加载状态
    const loadingMsg = {
      type: 'loading',
      isUser: false,
      id: 'loading-' + Date.now(),
      avatar: this.data.aiAvatar
    };
    this.addMessage(loadingMsg);

    // 构造请求数据
    const requestData = {
      query: inputText,
      conversation_id: conversationId,
      file_ids: fileIds
    };

    // 发送请求
    wx.request({
      url: 'https://www.lifengyun.online/part1/chat',
      method: 'POST',
      data: requestData,
      success: res => {
        // 移除loading消息
        const filtered = this.data.messages.filter(msg => msg.id !== loadingMsg.id);
        this.setData({ messages: filtered });

        if (res.data.error) {
          wx.showToast({ title: res.data.error, icon: 'none' });
          return;
        }

        // 处理AI响应
        res.data.contents.forEach(content => {
          const msgData = {
            type: content.content_type,
            isUser: false,
            avatar: this.data.aiAvatar,
            id: 'ai-' + Date.now()
          };

          switch(content.content_type) {
            case 'text':
              msgData.content = content.outputs.text || '';
              break;
            case 'image':
              msgData.content = content.outputs.image || '';
              break;
            case 'audio':
              msgData.content = content.outputs.audio || '';
              msgData.url = content.outputs.audio || '';
              break;
          }

          if (msgData.content) this.addMessage(msgData);
        });

        this.setData({ fileIds: [] });
      },
      fail: () => {
        this.updateMessageStatus(loadingMsg.id, { status: 'error' });
      }
    });

    this.setData({ inputText: '' });
  },

  // 添加消息到列表
  addMessage(message) {
    if (!this.validateMessage(message)) return;

    const newMessages = [...this.data.messages, message];
    this.setData({
      messages: newMessages,
      scrollId: message.id,
      scrollTop: newMessages.length * 10000
    });
  },

  // 更新消息状态
  updateMessageStatus(msgId, updates) {
    const newMessages = this.data.messages.map(msg => 
      msg.id === msgId ? {...msg, ...updates} : msg
    );
    this.setData({ messages: newMessages });
  },

  // 验证消息有效性
  validateMessage(msg) {
    if (msg.type === 'text') {
      return typeof msg.content === 'string' && msg.content.trim() !== '';
    }
    return !!msg.content;
  },

  // 输入处理
  onInput(e) {
    this.setData({ inputText: e.detail.value });
  },

  // 重试上传
  retryUpload(e) {
    const msgId = e.currentTarget.dataset.id;
    const msg = this.data.messages.find(m => m.id === msgId);
    if (!msg || msg.type !== 'image') return;

    this.updateMessageStatus(msgId, { status: 'uploading' });
    
    wx.uploadFile({
      url: 'http://www.lifengyun.online/part1/ai_upload_file',
      filePath: msg.content,
      name: 'file',
      formData: {
        conversation_id: this.data.conversationId || ''
      },
      success: res => {
        const data = JSON.parse(res.data);
        if (data.id) {
          this.updateMessageStatus(msgId, {
            status: 'success',
            fileId: data.id
          });
          this.setData({
            fileIds: [...this.data.fileIds, data.id],
            conversationId: data.conversation_id
          });
        }
      },
      fail: () => {
        this.updateMessageStatus(msgId, { status: 'error' });
      }
    });
  }
});