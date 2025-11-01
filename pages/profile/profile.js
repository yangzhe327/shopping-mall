Page({
  data: {
    username: '张三',
    points: 0,
    referralCode: 'BEER8888',
    orders: []
  },

  onLoad() {
    // 页面加载时执行
  },

  onShow() {
    // 每次显示页面时更新数据
    const app = getApp();
    if (app.globalData) {
      this.setData({
        points: app.globalData.referralPoints || 0,
        orders: app.globalData.orders || []
      });
    }
  },

  copyReferralCode() {
    wx.setClipboardData({
      data: this.data.referralCode,
      success() {
        wx.showToast({
          title: '推荐码已复制',
          icon: 'success'
          });
      }
    });
  },

  redeemPoints() {
    const app = getApp();
    
    if (app.globalData && app.globalData.referralPoints >= 3) {
      // 显示确认兑换弹窗
      wx.showModal({
        title: '确认兑换',
        content: '确定要兑换免费啤酒吗？将扣除3个积分',
        success: (res) => {
          if (res.confirm) {
            // 更新全局积分
            app.globalData.referralPoints = (app.globalData.referralPoints || 0) - 3;
            
            // 更新本地数据
            this.setData({
              points: app.globalData.referralPoints
            });

            // 在购物车中添加免费啤酒
            const freeBeer = {
              id: 999, // 特殊ID表示免费啤酒
              name: '免费兑换啤酒',
              price: 0,
              quantity: 1
            };

            // 添加到购物车
            if (!app.globalData.cart) {
              app.globalData.cart = [];
            }
            app.globalData.cart.push(freeBeer);

            wx.showToast({
              title: '兑换成功！已添加到购物车',
              icon: 'success'
            });
          }
        }
      });
    } else {
      wx.showToast({
        title: '积分不足',
        icon: 'none'
      });
    }
  }
})