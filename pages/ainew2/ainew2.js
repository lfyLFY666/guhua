const app = getApp()
Page({
  data: {
    isExamine: "false",
    messages: [],       // 消息列表
    inputText: '',      // 输入内容
    fileIds: [],        // 当前文件ID列表
    conversationId: null, // 当前会话ID
    uploading: false,   // 上传状态
    scrollTop: 0        // 滚动位置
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
        that.setData({ uploading: true });
        // 立即添加图片预览到消息列表
        const tempMsg = {
          type: 'image',
          content: file.path, // 使用本地临时路径
          isUser: true,
          status: 'uploading', // 上传状态
          id: Date.now() // 唯一标识
        };
        that.addMessage(tempMsg);

        wx.uploadFile({
          url: 'https://127.0.0.1:5000/ai_upload_file',
          filePath: file.path,
          name: 'file',
          formData: {
            conversation_id: that.data.conversationId 
              ? String(that.data.conversationId) 
              : '' // 确保只传递字符串或空值
          },
          success(res) {
            const data = JSON.parse(res.data);
            if (data.id) {
              // 更新消息状态为成功
              const newMessages = that.data.messages.map(msg => {
                if (msg.id === tempMsg.id) {
                  return { 
                    ...msg, 
                    status: 'success',
                    fileId: data.id // 存储文件ID用于后续请求
                  };
                }
                return msg;
              });
              that.setData({
                messages: newMessages,
                fileIds: [data.id],
                conversationId: data.conversation_id
              });
            }
          },
          fail() {
            // 更新消息状态为失败
            const newMessages = that.data.messages.map(msg => {
              if (msg.id === tempMsg.id) {
                return { ...msg, status: 'error' };
              }
              return msg;
            });
            that.setData({ messages: newMessages });
          },
          complete() {
            that.setData({ uploading: false });
          }
        });
      }
    });
  },

  // 发送消息处理（修改后）
  sendMessage() {
    const { inputText, fileIds, conversationId } = this.data;
    if (!inputText.trim() && fileIds.length === 0) return;

    // 如果有文件正在上传中
    const uploadingFiles = this.data.messages.filter(
      msg => msg.status === 'uploading'
    );
    if (uploadingFiles.length > 0) {
      wx.showToast({ title: '请等待文件上传完成', icon: 'none' });
      return;
    }

    // 添加用户消息
    this.addMessage({
      type: 'text',
      content: inputText,
      isUser: true
    });

    // 构造请求数据
    const requestData = {
      query: inputText,
      conversation_id: conversationId,
      file_ids: fileIds
    };

    // 发送请求
    wx.request({
      url: 'http://127.0.0.1:5000/chat',
      method: 'POST',
      data: requestData,
      success: res => {
        if (res.data.error) {
          wx.showToast({ title: res.data.error, icon: 'none' });
          return;
        }

        // 处理AI响应
        res.data.contents.forEach(content => {
          this.addMessage({
            type: content.content_type,
            content: content.outputs.text || content.outputs.image || content.outputs.audio || '',
            url: content.outputs.image || content.outputs.audio || '',
            isUser: false
          });
        });

        // 清空文件ID
        this.setData({ fileIds: [] });
      }
    });

    this.setData({ inputText: '' });
  },

  // 添加消息到列表
  addMessage(message) {
    // 检查 message.content 是否为字符串
    if (message.type === 'text') {
      if (typeof message.content !== 'string' || !message.content.trim()) {
        return; // 如果文本消息内容为空，直接返回
      }
    } else if (message.type === 'image' || message.type === 'audio') {
      if (!message.content) {
        return; // 如果图片或音频消息内容为空，直接返回
      }
    }
    
    this.setData({
      messages: [...this.data.messages, message],
      scrollTop: this.data.scrollTop + 10000  // 自动滚动到底部
    });
  },

  // 输入处理
  onInput(e) {
    this.setData({ inputText: e.detail.value });
  }
});