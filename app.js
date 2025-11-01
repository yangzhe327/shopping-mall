App({
  globalData: {
    userInfo: null,
    referralPoints: 8,
    referralCode: 'BEER8888',
    cart: [],
    orders: []
  },

  onLaunch() {
    // Initialize the app
    console.log('App launched');
  },
  
  onShow() {
    // App显示时执行
    console.log('App shown');
  }
})