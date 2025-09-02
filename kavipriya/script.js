/* -------------------- DATA -------------------- */
    const catalog = {
      morning: [
        {name:"Idli with Sambar & Chutney", veg:true, price:40, img:"images/idly.jpg"},
        {name:"Dosa (Plain/Masala)", veg:true, price:60, img:"images/dosa.jpg"},
        {name:"Pongal with Coconut Chutney", veg:true, price:55, img:"images/pongal.jpg"},
        {name:"Poori", veg:true, price:50, img:"images/poori.jpg"},
        {name:"Chicken Dosa", veg:false, price:110, img:"images/Chicken Dosa.jpg"},
        {name:"Egg Dosa / Egg Appam", veg:false, price:90, img:"images/Egg Dosa.jpg"}
      ],
      afternoon: [
        {name:"Sambar, Rasam, Poriyal, Kootu", veg:true, price:120, img:"images/Sambar, Rasam, Poriyal, Kootu.jpg"},
        {name:"Vegetable Biryani", veg:true, price:130, img:"images/Vegetable Biryani.jpg"},
        {name:"Parotta with Veg Kurma", veg:true, price:110, img:"images/Parotta.jpg"},
        {name:"Chicken Biryani / Mutton Biryani", veg:false, price:180, img:"images/Chicken Biryani.jpg"},
        {name:"Chicken Chettinad with Rice", veg:false, price:190, img:"images/Chicken Chettinad with Rice.jpg"},
        {name:"Mutton Sukka with Parotta", veg:false, price:210, img:"images/Mutton Sukka with Parotta.jpg"}
      ],
      evening: [
        {name:"Bajji (Onion / Potato / Vazhaikkai)", veg:true, price:60, img:"images/Bajji.jpg"},
        {name:"Bonda (Aloo Bonda)", veg:true, price:55, img:"images/Bonda.jpg"},
        {name:"Sundal", veg:true, price:45, img:"images/Sundal.jpg"},
        {name:"Tea", veg:true, price:15, img:"images/Tea.jpg"},
        {name:"Chicken Pakoda", veg:false, price:120, img:"images/Chicken Pakoda.jpg"},
        {name:"Egg Puff", veg:false, price:35, img:"images/Egg Puff.jpg"},    
      ],
      night: [
        {name:"Chapati with Kurma", veg:true, price:90, img:"images/Chapati.jpg"},
        {name:"Idiyappam with Coconut Milk", veg:true, price:85, img:"images/Idiyappam with Coconut Milk.jpg"},
        {name:"Appam with Stew", veg:true, price:95, img:"images/Appam with Stew.jpg"},
        {name:"Chicken Kothu Parotta", veg:false, price:150, img:"images/Chicken Kothu Parotta.jpg"},
        {name:"Mutton Chukka", veg:false, price:170, img:"images/Mutton Chukka.jpg"},
        {name:"Fish Curry with Rice", veg:false, price:160, img:"images/Fish Curry with Rice.jpg"}
      ]
    }
    /* -------------------- STATE -------------------- */
    let cart = JSON.parse(localStorage.getItem('cart')) || []
    let user = localStorage.getItem('user') || 'Guest'
    let orders = JSON.parse(localStorage.getItem('orders')) || []
    /* -------------------- DOM ELEMENTS -------------------- */
    const userTag = document.getElementById('userTag')
    const cartCount = document.getElementById('cartCount')
    const loginForm = document.getElementById('loginForm')
    const loginUser = document.getElementById('loginUser')
    const loginPass = document.getElementById('loginPass')
    const loginDemo = document.getElementById('loginDemo')
    const gridMorning = document.getElementById('grid-morning')
    const gridAfternoon = document.getElementById('grid-afternoon')
    const gridEvening = document.getElementById('grid-evening')
    const gridNight = document.getElementById('grid-night')
    const cartRows = document.getElementById('cartRows')
    const cartTotal = document.getElementById('cartTotal')
    const clearCartBtn = document.getElementById('clearCart')
    const placeOrderBtn = document.getElementById('placeOrder')
    const confirmList = document.getElementById('confirmList')
    const confirmTotal = document.getElementById('confirmTotal')
    const ordersList = document.getElementById('ordersList')
    const toast = document.getElementById('toast')
    /* -------------------- FUNCTIONS -------------------- */
    function renderCatalog() {
      gridMorning.innerHTML = catalog.morning.map(item => createCard(item)).join('')
      gridAfternoon.innerHTML = catalog.afternoon.map(item => createCard(item)).join('')
      gridEvening.innerHTML = catalog.evening.map(item => createCard(item)).join('')
      gridNight.innerHTML = catalog.night.map(item => createCard(item)).join('')
    }
    function createCard(item) {
      return `
        <div class="card glass">
          <img src="${item.img}" alt="${item.name}" class="img"/>
          <div>
            <h4>${item.name}</h4>
            <div class="meta">
              <span>${item.veg ? 'Veg' : 'Non-Veg'}</span>
              <span class="pill-tag">${item.price}₹</span>
            </div>
            <div class="actions">
              <button class="btn" onclick="addToCart('${item.name.replace(/'/g, "\'")}', ${item.price})">Add to Cart</button>
              <div class="qty-picker hidden">
                <button class="qty-btn" onclick="updateCartItem('${item.name.replace(/'/g, "\'")}', -1)">-</button>
                <span class="qty">1</span>
                <button class="qty-btn" onclick="updateCartItem('${item.name.replace(/'/g, "\'")}', 1)">+</button>
              </div>
            </div>
          </div>
        </div>
      `
    }
    function addToCart(name, price) {
      const existingItem = cart.find(item => item.name === name)
      if (existingItem) {
        existingItem.qty++
      } else {
        cart.push({ name, price, qty: 1 })
      }
      saveCart()
      renderCart()
      showToast()
    }
    function updateCartItem(name, change) {
      const item = cart.find(i => i.name === name)
      if (item) {
        item.qty += change
        if (item.qty <= 0) {
          cart = cart.filter(i => i.name !== name)
        }
      }
      saveCart()
      renderCart()
    }
    function renderCart() {
      cartRows.innerHTML = cart.map(item => `
        <div class="cart-row">
          <div>${item.name}</div>
          <div>${item.qty} x ₹${item.price}</div>
          <div>₹${item.qty * item.price}</div>
          <button class="btn-danger qty-btn" onclick="updateCartItem('${item.name.replace(/'/g, "\'")}', -${item.qty})">X</button>
        </div>
      `).join('')
      const total = cart.reduce((sum, item) => sum + (item.qty * item.price), 0)
      cartTotal.textContent = `₹${total}`
      cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0)
      confirmTotal.textContent = `₹${total}`
      if (cart.length === 0) {
        cartRows.innerHTML = '<div class="empty">Your cart is empty.</div>'
      }
    }
    function renderConfirmPage() {
      const lastOrder = orders[orders.length - 1]
      if (lastOrder) {
        confirmList.innerHTML = lastOrder.items.map(item => `
          <div class="cart-row">
            <div>${item.name}</div>
            <div>x ${item.qty}</div>
            <div>₹${item.qty * item.price}</div>
            <div></div>
          </div>
        `).join('')
        confirmTotal.textContent = `₹${lastOrder.total}`
      } else {
        confirmList.innerHTML = '<div class="empty">No items in this order.</div>'
        confirmTotal.textContent = '₹0'
      }
    }
    function saveCart() {
      localStorage.setItem('cart', JSON.stringify(cart))
    }
    function clearCart() {
      cart = []
      saveCart()
      renderCart()
      window.location.hash = '#menu' // Redirect to menu after clearing
    }
    function placeOrder() {
      if (cart.length === 0) {
        alert('Your cart is empty. Add some items before placing an order.')
        return
      }
      orders.push({ id: Date.now(), items: [...cart], total: cart.reduce((sum, item) => sum + (item.qty * item.price), 0), date: new Date().toLocaleString() })
      localStorage.setItem('orders', JSON.stringify(orders))
      cart = []
      saveCart()
      renderCart()
      window.location.hash = '#confirm'
    }
    function renderOrders() {
      if (orders.length === 0) {
        ordersList.innerHTML = '<div class="empty">No previous orders.</div>'
        return
      }
      ordersList.innerHTML = orders.map(order => `
        <div class="cart-panel" style="margin-bottom:15px">
          <div style="font-weight:bold;margin-bottom:10px">Order ID: #${order.id} (${order.date})</div>
          ${order.items.map(item => `
            <div class="cart-row">
              <div>${item.name}</div>
              <div>${item.qty} x ₹${item.price}</div>
              <div>₹${item.qty * item.price}</div>
              <div></div>
            </div>
          `).join('')}
          <div class="total">
            <span>Total:</span>
            <span>₹${order.total}</span>
          </div>
        </div>
      `).join('')
    }
    function showToast() {
      toast.style.display = 'block'
      setTimeout(() => {
        toast.style.display = 'none'
      }, 2000)
    }
    function navigate() {
      const pageId = window.location.hash.substring(1) || 'login'
      document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active')
      })
      document.getElementById(`page-${pageId}`).classList.add('active')
      if (pageId === 'menu') {
        renderCatalog()
      } else if (pageId === 'cart') {
        renderCart()
      } else if (pageId === 'orders') {
        renderOrders()
      } else if (pageId === 'confirm') {
        renderConfirmPage()
      }
    }
    /* -------------------- EVENT LISTENERS -------------------- */
    window.addEventListener('hashchange', navigate)
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault()
      user = loginUser.value || 'Guest'
      localStorage.setItem('user', user)
      userTag.textContent = user
      window.location.hash = '#menu'
    })
    loginDemo.addEventListener('click', () => {
      loginUser.value = 'demo'
      loginPass.value = 'demo'
      loginForm.dispatchEvent(new Event('submit'))
    })
    clearCartBtn.addEventListener('click', clearCart)
    placeOrderBtn.addEventListener('click', placeOrder)
    /* -------------------- INITIALIZATION -------------------- */
    userTag.textContent = user
    renderCart() // Initial render of cart count
    navigate() // Handle initial page load
  

