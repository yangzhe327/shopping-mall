Page({
  data: {
    cart: [],
    referralCode: '',
    totalPrice: 0
  },

  onLoad() {
    // 页面加载时执行
  },

  onShow() {
    // 每次显示页面时更新购物车数据
    const app = getApp();
    if (app.globalData) {
      this.setData({
        cart: app.globalData.cart || []
      });
      this.calculateTotal();
    }
  },

  calculateTotal() {
    let total = 0;
    this.data.cart.forEach(item => {
      total += item.price * item.quantity;
    });
    this.setData({
      totalPrice: total.toFixed(2)
    });
  },

  increaseQuantity(e) {
    const id = e.currentTarget.dataset.id;
    const app = getApp();
    
    if (!app.globalData.cart) {
      app.globalData.cart = [];
    }
    
    app.globalData.cart = app.globalData.cart.map(item => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });
    
    this.setData({
      cart: app.globalData.cart
    });
    
    this.calculateTotal();
  },

  decreaseQuantity(e) {
    const id = e.currentTarget.dataset.id;
    const app = getApp();
    
    if (!app.globalData.cart) {
      app.globalData.cart = [];
      return;
    }
    
    // 查找要减少数量的商品
    const itemToDecrease = app.globalData.cart.find(item => item.id === id);
    
    // 如果是免费啤酒且数量为1，需要返还积分
    if (itemToDecrease && itemToDecrease.id === 999 && itemToDecrease.quantity === 1) {
      // 返还积分
      app.globalData.referralPoints = (app.globalData.referralPoints || 0) + 3;
      
      // 更新个人页面数据（如果当前在个人页面）
      const pages = getCurrentPages();
      const profilePage = pages.find(page => page.route && page.route.includes('profile'));
      if (profilePage) {
        profilePage.setData({
          points: app.globalData.referralPoints
        });
      }
    }
    
    // 过滤掉数量为0的商品
    app.globalData.cart = app.globalData.cart.map(item => {
      if (item.id === id && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    }).filter(item => {
      // 如果是目标商品且数量为1，则减为0后过滤掉
      if (item.id === id && item.quantity === 1) {
        return false;
      }
      return true;
    });
    
    this.setData({
      cart: app.globalData.cart
    });
    
    this.calculateTotal();
  },

  onReferralInput(e) {
    this.setData({
      referralCode: e.detail.value
    });
  },

  checkout() {
    const app = getApp();
    
    // 检查购物车是否存在
    if (!app.globalData.cart) {
      app.globalData.cart = [];
    }
    
    // 这里应该处理支付逻辑
    if (app.globalData.cart.length === 0) {
      wx.showToast({
        title: '购物车为空',
        icon: 'none'
      });
      return;
    }
    
    if (this.data.referralCode) {
      // 如果输入了推荐码，则给对应用户增加积分
      // 在实际应用中，这里会调用后端API验证推荐码并增加积分
      console.log('推荐码:', this.data.referralCode);
      
      // 增加积分
      app.globalData.referralPoints = (app.globalData.referralPoints || 0) + 1;
      
      // 更新个人页面数据（如果当前在个人页面）
      const pages = getCurrentPages();
      const profilePage = pages.find(page => page.route && page.route.includes('profile'));
      if (profilePage) {
        profilePage.setData({
          points: app.globalData.referralPoints
        });
      }
      
      wx.showToast({
        title: '积分已添加给推荐人',
        icon: 'none',
        duration: 2000
      });
    }
    
    // 生成订单记录
    const order = {
      id: Date.now(), // 使用时间戳作为简单ID
      orderId: 'ORD' + Date.now(),
      amount: parseFloat(this.data.totalPrice),
      date: this.formatDate(new Date())
    };
    
    // 更新全局订单数据
    if (!app.globalData.orders) {
      app.globalData.orders = [];
    }
    app.globalData.orders.push(order);
    
    // 更新个人页面的订单记录（如果当前在个人页面）
    const pages = getCurrentPages();
    const profilePage = pages.find(page => page.route && page.route.includes('profile'));
    if (profilePage) {
      profilePage.setData({
        orders: app.globalData.orders
      });
    }
    
    wx.showToast({
      title: '结算成功',
      icon: 'success',
      duration: 2000
    });
    
    // 清空购物车
    app.globalData.cart = [];
    this.setData({
      cart: [],
      totalPrice: 0
    });
  },
  
  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
})