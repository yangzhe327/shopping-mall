Page({
  data: {
    products: [
      {
        id: 1,
        name: '经典拉格啤酒',
        description: '清爽口感，麦香浓郁，适合各种场合',
        price: 12.80,
        image: '../../images/product1.png'
      },
      {
        id: 2,
        name: '小麦精酿啤酒',
        description: '德国工艺，泡沫丰富，口感醇厚',
        price: 18.50,
        image: '../../images/product2.png'
      },
      {
        id: 3,
        name: 'IPA精酿啤酒',
        description: '苦甜平衡，果香浓郁，深受精酿爱好者喜爱',
        price: 25.00,
        image: '../../images/product3.png'
      }
    ]
  },

  onLoad() {
    // 页面加载时执行
  },

  addToCart(e) {
    const product = e.currentTarget.dataset.product;
    const app = getApp();
    
    // 确保购物车数组存在
    if (!app.globalData.cart) {
      app.globalData.cart = [];
    }
    
    // 添加到全局购物车
    app.globalData.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
    
    wx.showToast({
      title: '已添加到购物车',
      icon: 'success',
      duration: 1000
    });
  }
})