const Order = require('../models/order');
const Product = require('../models/product'); // Product model cha nav check kar - Product / product asel tar badal

// CREATE - Navin Order
exports.createOrder = async (req, res) => {
  try {
    const { user, customerName, customerPhone, items, totalAmount, total, address, phone, status } = req.body;

    // ✅ Items madhe name nasel tar Product madhun shodhun ghe
    const fixedItems = await Promise.all((items || []).map(async (i) => {
      let pName = i.name || i.productName || i.title || '';
      if (!pName && i.product) {
        try {
          const p = await Product.findById(i.product);
          if (p) pName = p.name || p.title || '';
        } catch (e) {}
      }
      return {
        product: i.product,
        name: pName || 'Product',
        productName: pName || 'Product',
        quantity: i.quantity || i.qty || 1,
        price: i.price || 0,
        image: i.image || ''
      };
    }));

    const order = new Order({
      user: user || null,
      customerName: customerName || 'Customer',
      customerPhone: customerPhone || phone || '',
      items: fixedItems,
      totalAmount: totalAmount || total || 0,
      address: address || '',
      phone: phone || customerPhone || '',
      status: status || 'Pending'
    });

    await order.save();
    res.status(201).json(order);
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: e.message });
  }
};

// GET ALL - Admin la - Junya + Navin saglyanna nav yenar
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name phone address email')
      .populate('items.product', 'name title price image')
      .sort({ createdAt: -1 });

    const fixed = orders.map(o => {
      const obj = o.toObject();
      return {
        ...obj,
        customerName: obj.customerName || obj.user?.name || 'Customer',
        customerPhone: obj.customerPhone || obj.phone || obj.user?.phone || '-',
        items: obj.items.map(i => ({
          ...i,
          name: i.name || i.productName || i.product?.name || i.product?.title || 'Product'
        }))
      };
    });

    res.json(fixed);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// GET ONE
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name phone address')
      .populate('items.product', 'name title price');
    if (!order) return res.status(404).json({ message: 'Order nahi sapadla' });
    res.json(order);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// UPDATE STATUS
exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(order);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

// DELETE
exports.deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order Delete Zala ✅' });
  } catch (e) { res.status(500).json({ error: e.message }); }
};