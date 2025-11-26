import { useState, useContext } from 'react';
import {
  LayoutDashboard,
  Package,
  Heart,
  Settings as SettingsIcon,
  HelpCircle,
  LogOut,
  Mail,
  Calendar,
  TrendingUp,
  User,
  CreditCard,
  Phone,
  Edit,
  ShoppingBag,
  ChevronRight,
  MapPin,
  MessageSquare,
  Lock,
  Bell,
  X,
  Check,
  Clock,
  Plus,
  Minus,
  Trash2,
  Save,
  ArrowLeft
} from 'lucide-react';
import { useCart } from '../checkout-page/CartContext';
import './UserDashboard.css';

const userProfile = {
  name: "Sanjay",
  email: "sanjay@gmail.com",
  phone: "+91 63041 54392",
  joined: "January 2025",
  membershipTier: "Gold Member"
};

const defaultOrders = [
  {
    id: "ORD-2025-001",
    item: "Organic Tomatoes",
    img: "https://media.istockphoto.com/id/831570242/photo/three-juicy-red-tomatoes-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=bBrjZsWY4eg90OpA2S6cO3psGR1TFx8f4L0HAmIQqm4=",
    date: "15 Oct 2025",
    status: "Delivered",
    price: 130,
    quantity: "2 kg",
    description: "Fresh organic tomatoes from local farms. Rich in nutrients and perfect for salads and cooking.",
    deliveryDate: "17 Oct 2025",
    trackingNumber: "TRK-987654321"
  },
  {
    id: "ORD-2025-002",
    item: "Fresh Cabbage",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVAoiU5oGPOTzIsieqTLHJRUEq7iozCcylXg&s",
    date: "20 Sep 2025",
    status: "Pending",
    price: 75,
    quantity: "1 kg",
    description: "Crisp and fresh green cabbage. Excellent source of vitamin C and fiber.",
    deliveryDate: "Expected: 25 Sep 2025",
    trackingNumber: "TRK-987654322"
  },
  {
    id: "ORD-2025-003",
    item: "Sweet Pineapple",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Pineapple_and_cross_section.jpg",
    date: "25 Aug 2025",
    status: "Delivered",
    price: 56,
    quantity: "1 piece",
    description: "Sweet and juicy pineapple. Packed with vitamins and perfect for fresh juice.",
    deliveryDate: "27 Aug 2025",
    trackingNumber: "TRK-987654323"
  }
];

const defaultWishlist = [
  {
    id: 1,
    item: "Premium Alphonso Mango",
    img: "https://upload.wikimedia.org/wikipedia/commons/9/90/Hapus_Mango.jpg",
    note: "Perfect for summer",
    price: 220,
    rating: 4.8,
    reviews: 124
  },
  {
    id: 2,
    item: "Fresh Strawberries",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/29/PerfectStrawberry.jpg",
    note: "Premium quality",
    price: 180,
    rating: 4.6,
    reviews: 89
  },
  {
    id: 3,
    item: "Seedless Grapes",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/36/Kyoho-grape.jpg",
    note: "Great for snacking",
    price: 260,
    rating: 4.9,
    reviews: 156
  }
];

const settingsOptions = [
  {
    id: 1,
    icon: User,
    title: "Edit Profile",
    description: "Update your name, email, and phone number",
    action: "Edit"
  },
  {
    id: 2,
    icon: Bell,
    title: "Notifications",
    description: "Manage order updates and promotional emails",
    action: "Configure"
  },
  {
    id: 3,
    icon: Lock,
    title: "Privacy & Security",
    description: "Change password and manage security settings",
    action: "Manage"
  },
  {
    id: 4,
    icon: CreditCard,
    title: "Payment Methods",
    description: "Add or remove payment options",
    action: "Update"
  },
  {
    id: 5,
    icon: MapPin,
    title: "Shipping Addresses",
    description: "Manage your delivery locations",
    action: "View"
  }
];

const helpTopics = [
  {
    id: 1,
    icon: Package,
    title: "Order Tracking",
    description: "Track your orders in real-time with our advanced tracking system"
  },
  {
    id: 2,
    icon: CreditCard,
    title: "Payment Help",
    description: "Multiple payment options including UPI, cards, and COD available"
  },
  {
    id: 3,
    icon: MessageSquare,
    title: "Returns & Refunds",
    description: "Easy 7-day return policy with instant refund processing"
  },
  {
    id: 4,
    icon: HelpCircle,
    title: "Customer Support",
    description: "24/7 support team ready to assist you with any queries"
  }
];

const sidebarSections = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "orders", label: "My Orders", icon: Package },
  { key: "wishlist", label: "Wishlist", icon: Heart },
  { key: "settings", label: "Settings", icon: SettingsIcon },
  { key: "help", label: "Help Center", icon: HelpCircle }
];

const paymentMethods = [
  {
    id: 1,
    type: "Credit Card",
    last4: "1234",
    expiry: "12/26",
    isDefault: true
  },
  {
    id: 2,
    type: "Debit Card",
    last4: "5678",
    expiry: "09/25",
    isDefault: false
  },
  {
    id: 3,
    type: "UPI",
    last4: "umak@paytm",
    expiry: null,
    isDefault: false
  }
];

const shippingAddresses = [
  {
    id: 1,
    name: "Home",
    address: "123 Green Street, Garden City, Bangalore 560001",
    phone: "+91 98765 43210",
    isDefault: true
  },
  {
    id: 2,
    name: "Office",
    address: "456 Business Park, Tech Hub, Bangalore 560098",
    phone: "+91 98765 43210",
    isDefault: false
  }
];

function UserDashboard({ orders: propOrders, wishlist: propWishlist }) {
  const [section, setSection] = useState('dashboard');
  const [selectedOrder, setSelectedOrder] = useState(null);
  // Removed the navigate variable
  
  // Get only the addToCart function from the CartContext
  const { addToCart } = useCart();

  const [wishlistItems, setWishlistItems] = useState(
    Array.isArray(propWishlist) ? propWishlist : defaultWishlist
  );
  const [notification, setNotification] = useState('');
  const [editProfileModal, setEditProfileModal] = useState(false);
  const [settingsModal, setSettingsModal] = useState({ isOpen: false, type: null });
  const [editProfile, setEditProfile] = useState({
    name: userProfile.name,
    email: userProfile.email,
    phone: userProfile.phone
  });
  const [notificationSettings, setNotificationSettings] = useState({
    orderUpdates: true,
    promotionalEmails: false,
    newsletter: true,
    smsAlerts: false
  });
  const [securitySettings, setSecuritySettings] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactorAuth: false
  });
  const [paymentMethodsList, setPaymentMethodsList] = useState(paymentMethods);
  const [addressesList, setAddressesList] = useState(shippingAddresses);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const orders = Array.isArray(propOrders) ? propOrders : defaultOrders;

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
  };

  const closeOrderDetails = () => {
    setSelectedOrder(null);
  };

  // Updated handleAddToCart to ONLY add to cart and remove from wishlist
  const handleAddToCart = (item) => {
    addToCart(item);
    setWishlistItems(prev => prev.filter(wishlistItem => wishlistItem.id !== item.id));
    // The 'navigate' line has been removed. User will stay on the wishlist page.
    showNotification(`${item.item} added to cart!`);
  };

  const handleRemoveFromWishlist = (itemId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== itemId));
    showNotification('Item removed from wishlist');
  };

  const handleSettingsAction = (title, action) => {
    if (title === "Edit Profile") {
      setEditProfileModal(true);
    } else {
      setSettingsModal({ isOpen: true, type: title });
    }
  };

  const handleSaveProfile = () => {
    userProfile.name = editProfile.name;
    userProfile.email = editProfile.email;
    userProfile.phone = editProfile.phone;
    setEditProfileModal(false);
    showNotification('Profile updated successfully!');
  };

  const handleSaveNotifications = () => {
    setSettingsModal({ isOpen: false, type: null });
    showNotification('Notification preferences updated!');
  };

  const handleSaveSecurity = () => {
    if (securitySettings.newPassword !== securitySettings.confirmPassword) {
      showNotification('Passwords do not match!');
      return;
    }
    setSettingsModal({ isOpen: false, type: null });
    showNotification('Security settings updated!');
  };

  const handleAddPaymentMethod = () => {
    const newMethod = {
      id: paymentMethodsList.length + 1,
      type: "Credit Card",
      last4: "9999",
      expiry: "12/27",
      isDefault: false
    };
    setPaymentMethodsList([...paymentMethodsList, newMethod]);
    showNotification('Payment method added!');
  };

  const handleSetDefaultPayment = (id) => {
    setPaymentMethodsList(
      paymentMethodsList.map(method => ({
        ...method,
        isDefault: method.id === id
      }))
    );
    showNotification('Default payment method updated!');
  };

  const handleRemovePaymentMethod = (id) => {
    if (paymentMethodsList.find(method => method.id === id)?.isDefault) {
      showNotification('Cannot remove default payment method!');
      return;
    }
    setPaymentMethodsList(paymentMethodsList.filter(method => method.id !== id));
    showNotification('Payment method removed!');
  };

  const handleAddAddress = () => {
    const newAddress = {
      id: addressesList.length + 1,
      name: "New Address",
      address: "789 New Street, New Area, New City 560123",
      phone: "+91 98765 43210",
      isDefault: false
    };
    setAddressesList([...addressesList, newAddress]);
    showNotification('Address added!');
  };

  const handleSetDefaultAddress = (id) => {
    setAddressesList(
      addressesList.map(address => ({
        ...address,
        isDefault: address.id === id
      }))
    );
    showNotification('Default address updated!');
  };

  const handleRemoveAddress = (id) => {
    if (addressesList.find(address => address.id === id)?.isDefault) {
      showNotification('Cannot remove default address!');
      return;
    }
    setAddressesList(addressesList.filter(address => address.id !== id));
    showNotification('Address removed!');
  };

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    showNotification('Logged out successfully');
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  const handleTrackOrder = (orderId) => {
    showNotification(`Tracking order ${orderId}...`);
  };

  const handleContactSupport = () => {
    showNotification('Opening support chat...');
  };

  const totalSpent = orders.reduce((sum, o) => sum + o.price, 0);

  return (
    <div className="dashboard-wrapper">
      {notification && (
        <div className="notification-toast">
          {notification}
        </div>
      )}

      <div className="dashboard-container">
        <aside className="dashboard-sidebar">
          <div className="sidebar-header">
            <div className="brand-logo">
              <ShoppingBag className="logo-icon" />
              <div className="brand-text">
                <h1 className="brand-name">FreshHarvest</h1>
                <p className="brand-tagline">Farm Fresh Quality</p>
              </div>
            </div>
          </div>

          <div className="user-profile-section">
            <div className="user-avatar">
              <span className="avatar-text">{userProfile.name.charAt(0)}</span>
            </div>
            <div className="user-info">
              <h3 className="user-name">{userProfile.name}</h3>
              <span className="user-tier">{userProfile.membershipTier}</span>
            </div>
          </div>

          <nav className="sidebar-nav">
            {sidebarSections.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  className={`nav-item ${section === item.key ? 'active' : ''}`}
                  onClick={() => setSection(item.key)}
                >
                  <Icon className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                  {section === item.key && <ChevronRight className="nav-chevron" />}
                </button>
              );
            })}
          </nav>

          <div className="sidebar-footer">
            <button className="logout-btn" onClick={handleLogout}>
              <LogOut className="logout-icon" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        <main className="dashboard-main">
          {section === 'dashboard' && (
            <div className="content-section">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Dashboard Overview</h2>
                  <p className="section-subtitle">Welcome back! Here's your account summary</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card stat-primary">
                  <div className="stat-icon-wrapper">
                    <Package className="stat-icon" />
                  </div>
                  <div className="stat-content">
                    <p className="stat-value">{orders.length}</p>
                    <p className="stat-label">Total Orders</p>
                  </div>
                </div>

                <div className="stat-card stat-secondary">
                  <div className="stat-icon-wrapper">
                    <Heart className="stat-icon" />
                  </div>
                  <div className="stat-content">
                    <p className="stat-value">{wishlistItems.length}</p>
                    <p className="stat-label">Wishlist Items</p>
                  </div>
                </div>

                <div className="stat-card stat-accent">
                  <div className="stat-icon-wrapper">
                    <TrendingUp className="stat-icon" />
                  </div>
                  <div className="stat-content">
                    <p className="stat-value">₹{totalSpent}</p>
                    <p className="stat-label">Total Spent</p>
                  </div>
                </div>
              </div>

              <div className="dashboard-grid">
                <div className="profile-card">
                  <div className="card-header">
                    <h3 className="card-title">Profile Information</h3>
                    <button 
                      className="edit-btn"
                      onClick={() => setEditProfileModal(true)}
                    >
                      <Edit className="edit-icon" />
                      Edit
                    </button>
                  </div>
                  <div className="profile-details">
                    <div className="detail-item">
                      <Mail className="detail-icon" />
                      <div className="detail-info">
                        <span className="detail-label">Email</span>
                        <span className="detail-value">{userProfile.email}</span>
                      </div>
                    </div>
                    <div className="detail-item">
                      <Phone className="detail-icon" />
                      <div className="detail-info">
                        <span className="detail-label">Phone</span>
                        <span className="detail-value">{userProfile.phone}</span>
                      </div>
                    </div>
                    <div className="detail-item">
                      <Calendar className="detail-icon" />
                      <div className="detail-info">
                        <span className="detail-label">Member Since</span>
                        <span className="detail-value">{userProfile.joined}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="recent-orders-card">
                  <div className="card-header">
                    <h3 className="card-title">Recent Orders</h3>
                    <button className="view-all-btn" onClick={() => setSection('orders')}>
                      View All
                    </button>
                  </div>
                  <div className="orders-preview">
                    {orders.slice(0, 2).map(order => (
                      <div key={order.id} className="order-preview-item">
                        <img src={order.img} alt={order.item} className="order-img" />
                        <div className="order-info">
                          <h4 className="order-name">{order.item}</h4>
                          <p className="order-date">{order.date}</p>
                        </div>
                        <span className={`order-status status-${order.status.toLowerCase()}`}>
                          {order.status === 'Delivered' ? <Check className="status-icon" /> : <Clock className="status-icon" />}
                          {order.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {section === 'orders' && (
            <div className="content-section">
              <div className="section-header">
                <div>
                  <h2 className="section-title">My Orders</h2>
                  <p className="section-subtitle">Track and manage all your orders</p>
                </div>
              </div>

              <div className="orders-list">
                {orders.map(order => (
                  <div key={order.id} className="order-card">
                    <div className="order-image-wrapper">
                      <img src={order.img} alt={order.item} className="order-image" />
                    </div>
                    <div className="order-details">
                      <div className="order-header">
                        <h3 className="order-item-name">{order.item}</h3>
                        <span className={`order-badge status-${order.status.toLowerCase()}`}>
                          {order.status === 'Delivered' ? <Check className="status-icon" /> : <Clock className="status-icon" />}
                          {order.status}
                        </span>
                      </div>
                      <p className="order-id">Order ID: {order.id}</p>
                      <p className="order-quantity">Quantity: {order.quantity}</p>
                      <p className="order-date-text">Ordered on {order.date}</p>
                    </div>
                    <div className="order-actions">
                      <p className="order-price">₹{order.price}</p>
                      <button className="order-btn" onClick={() => handleViewDetails(order)}>
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'wishlist' && (
            <div className="content-section">
              <div className="section-header">
                <div>
                  <h2 className="section-title">My Wishlist</h2>
                  <p className="section-subtitle">Your favorite items saved for later</p>
                </div>
              </div>

              {wishlistItems.length === 0 ? (
                <div className="empty-state">
                  <Heart className="empty-icon" />
                  <h3 className="empty-title">Your wishlist is empty</h3>
                  <p className="empty-description">Start adding items you love to your wishlist</p>
                </div>
              ) : (
                <div className="wishlist-grid">
                  {wishlistItems.map(product => (
                    <div key={product.id} className="wishlist-card">
                      <div className="wishlist-image-wrapper">
                        <img src={product.img} alt={product.item} className="wishlist-image" />
                        <button 
                          className="wishlist-heart-btn"
                          onClick={() => handleRemoveFromWishlist(product.id)}
                        >
                          <Heart className="heart-icon filled" />
                        </button>
                      </div>
                      <div className="wishlist-content">
                        <h3 className="wishlist-item-name">{product.item}</h3>
                        <p className="wishlist-note">{product.note}</p>
                        <div className="wishlist-rating">
                          <span className="rating-value">★ {product.rating}</span>
                          <span className="rating-reviews">({product.reviews})</span>
                        </div>
                        <div className="wishlist-footer">
                          <p className="wishlist-price">₹{product.price}</p>
                          <button
                            className="add-cart-btn"
                            onClick={() => handleAddToCart(product)}
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {section === 'settings' && (
            <div className="content-section">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Account Settings</h2>
                  <p className="section-subtitle">Manage your account preferences and security</p>
                </div>
              </div>

              <div className="settings-list">
                {settingsOptions.map(option => {
                  const Icon = option.icon;
                  return (
                    <div key={option.id} className="settings-card">
                      <div className="settings-icon-wrapper">
                        <Icon className="settings-icon" />
                      </div>
                      <div className="settings-info">
                        <h3 className="settings-title">{option.title}</h3>
                        <p className="settings-description">{option.description}</p>
                      </div>
                      <button
                        className="settings-action-btn"
                        onClick={() => handleSettingsAction(option.title, option.action)}
                      >
                        {option.action}
                        <ChevronRight className="chevron-icon" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {section === 'help' && (
            <div className="content-section">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Help Center</h2>
                  <p className="section-subtitle">Get answers to your questions</p>
                </div>
              </div>

              <div className="help-grid">
                {helpTopics.map(topic => {
                  const Icon = topic.icon;
                  return (
                    <div key={topic.id} className="help-card">
                      <div className="help-icon-wrapper">
                        <Icon className="help-icon" />
                      </div>
                      <h3 className="help-title">{topic.title}</h3>
                      <p className="help-description">{topic.description}</p>
                    </div>
                  );
                })}
              </div>

              <div className="contact-card">
                <h3 className="contact-title">Still Need Help?</h3>
                <p className="contact-subtitle">Our support team is available 24/7</p>
                <div className="contact-methods">
                  <div className="contact-item">
                    <Mail className="contact-icon" />
                    <div className="contact-details">
                      <span className="contact-label">Email Support</span>
                      <span className="contact-value">support@freshharvest.com</span>
                    </div>
                  </div>
                  <div className="contact-item">
                    <Phone className="contact-icon" />
                    <div className="contact-details">
                      <span className="contact-label">Phone Support</span>
                      <span className="contact-value">1800-123-4567</span>
                    </div>
                  </div>
                </div>
                <button className="primary-btn full-width" onClick={handleContactSupport}>
                  Contact Support
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {selectedOrder && (
        <div className="modal-overlay" onClick={closeOrderDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeOrderDetails}>
              <X />
            </button>
            <div className="modal-header">
              <h2 className="modal-title">Order Details</h2>
              <span className={`order-badge status-${selectedOrder.status.toLowerCase()}`}>
                {selectedOrder.status === 'Delivered' ? <Check className="status-icon" /> : <Clock className="status-icon" />}
                {selectedOrder.status}
              </span>
            </div>
            <div className="modal-body">
              <div className="modal-image-section">
                <img src={selectedOrder.img} alt={selectedOrder.item} className="modal-image" />
              </div>
              <div className="modal-info-section">
                <h3 className="modal-item-name">{selectedOrder.item}</h3>
                <p className="modal-description">{selectedOrder.description}</p>

                <div className="modal-details-grid">
                  <div className="modal-detail-item">
                    <span className="modal-detail-label">Order ID</span>
                    <span className="modal-detail-value">{selectedOrder.id}</span>
                  </div>
                  <div className="modal-detail-item">
                    <span className="modal-detail-label">Quantity</span>
                    <span className="modal-detail-value">{selectedOrder.quantity}</span>
                  </div>
                  <div className="modal-detail-item">
                    <span className="modal-detail-label">Order Date</span>
                    <span className="modal-detail-value">{selectedOrder.date}</span>
                  </div>
                  <div className="modal-detail-item">
                    <span className="modal-detail-label">Delivery Date</span>
                    <span className="modal-detail-value">{selectedOrder.deliveryDate}</span>
                  </div>
                  <div className="modal-detail-item">
                    <span className="modal-detail-label">Tracking Number</span>
                    <span className="modal-detail-value">{selectedOrder.trackingNumber}</span>
                  </div>
                  <div className="modal-detail-item">
                    <span className="modal-detail-label">Total Amount</span>
                    <span className="modal-detail-value modal-price">₹{selectedOrder.price}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-btn secondary" onClick={closeOrderDetails}>
                Close
              </button>
              <button 
                className="modal-btn primary"
                onClick={() => {
                  handleTrackOrder(selectedOrder.id);
                  closeOrderDetails();
                }}
              >
                Track Order
              </button>
            </div>
          </div>
        </div>
      )}

      {editProfileModal && (
        <div className="modal-overlay" onClick={() => setEditProfileModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setEditProfileModal(false)}>
              <X />
            </button>
            <div className="modal-header">
              <h2 className="modal-title">Edit Profile</h2>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={editProfile.name}
                  onChange={(e) => setEditProfile({...editProfile, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  className="form-input" 
                  value={editProfile.email}
                  onChange={(e) => setEditProfile({...editProfile, email: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="tel" 
                  className="form-input" 
                  value={editProfile.phone}
                  onChange={(e) => setEditProfile({...editProfile, phone: e.target.value})}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-btn secondary" onClick={() => setEditProfileModal(false)}>
                Cancel
              </button>
              <button className="modal-btn primary" onClick={handleSaveProfile}>
                <Save className="save-icon" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {settingsModal.isOpen && (
        <div className="modal-overlay" onClick={() => setSettingsModal({ isOpen: false, type: null })}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSettingsModal({ isOpen: false, type: null })}>
              <X />
            </button>
            <div className="modal-header">
              <h2 className="modal-title">{settingsModal.type}</h2>
            </div>
            <div className="modal-body">
              {settingsModal.type === "Notifications" && (
                <div className="settings-form">
                  <div className="toggle-group">
                    <div className="toggle-item">
                      <div className="toggle-info">
                        <h4>Order Updates</h4>
                        <p>Get notified about your order status</p>
                      </div>
                      <label className="toggle-switch">
                        <input 
                          type="checkbox" 
                          checked={notificationSettings.orderUpdates}
                          onChange={(e) => setNotificationSettings({
                            ...notificationSettings,
                            orderUpdates: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                    <div className="toggle-item">
                      <div className="toggle-info">
                        <h4>Promotional Emails</h4>
                        <p>Receive offers and discounts</p>
                      </div>
                      <label className="toggle-switch">
                        <input 
                          type="checkbox" 
                          checked={notificationSettings.promotionalEmails}
                          onChange={(e) => setNotificationSettings({
                            ...notificationSettings,
                            promotionalEmails: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                    <div className="toggle-item">
                      <div className="toggle-info">
                        <h4>Newsletter</h4>
                        <p>Weekly newsletter with updates</p>
                      </div>
                      <label className="toggle-switch">
                        <input 
                          type="checkbox" 
                          checked={notificationSettings.newsletter}
                          onChange={(e) => setNotificationSettings({
                            ...notificationSettings,
                            newsletter: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                    <div className="toggle-item">
                      <div className="toggle-info">
                        <h4>SMS Alerts</h4>
                        <p>Important updates via SMS</p>
                      </div>
                      <label className="toggle-switch">
                        <input 
                          type="checkbox" 
                          checked={notificationSettings.smsAlerts}
                          onChange={(e) => setNotificationSettings({
                            ...notificationSettings,
                            smsAlerts: e.target.checked
                          })}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {settingsModal.type === "Privacy & Security" && (
                <div className="settings-form">
                  <div className="form-group">
                    <label className="form-label">Current Password</label>
                    <input 
                      type="password" 
                      className="form-input" 
                      value={securitySettings.currentPassword}
                      onChange={(e) => setSecuritySettings({
                        ...securitySettings,
                        currentPassword: e.target.value
                      })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input 
                      type="password" 
                      className="form-input" 
                      value={securitySettings.newPassword}
                      onChange={(e) => setSecuritySettings({
                        ...securitySettings,
                        newPassword: e.target.value
                      })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input 
                      type="password" 
                      className="form-input" 
                      value={securitySettings.confirmPassword}
                      onChange={(e) => setSecuritySettings({
                        ...securitySettings,
                        confirmPassword: e.target.value
                      })}
                    />
                  </div>
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <h4>Two-Factor Authentication</h4>
                      <p>Add an extra layer of security</p>
                    </div>
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={securitySettings.twoFactorAuth}
                        onChange={(e) => setSecuritySettings({
                          ...securitySettings,
                          twoFactorAuth: e.target.checked
                        })}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              )}

              {settingsModal.type === "Payment Methods" && (
                <div className="settings-form">
                  <div className="payment-methods-list">
                    {paymentMethodsList.map(method => (
                      <div key={method.id} className="payment-method-item">
                        <div className="payment-method-info">
                          <h4>{method.type}</h4>
                          <p>•••• {method.last4}</p>
                          {method.expiry && <p>Expires: {method.expiry}</p>}
                        </div>
                        <div className="payment-method-actions">
                          {method.isDefault && (
                            <span className="default-badge">Default</span>
                          )}
                          <button 
                            className="action-btn"
                            onClick={() => handleSetDefaultPayment(method.id)}
                          >
                            Set Default
                          </button>
                          <button 
                            className="action-btn remove"
                            onClick={() => handleRemovePaymentMethod(method.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="add-btn" onClick={handleAddPaymentMethod}>
                    <Plus className="add-icon" />
                    Add Payment Method
                  </button>
                </div>
              )}

              {settingsModal.type === "Shipping Addresses" && (
                <div className="settings-form">
                  <div className="addresses-list">
                    {addressesList.map(address => (
                      <div key={address.id} className="address-item">
                        <div className="address-info">
                          <h4>{address.name}</h4>
                          <p>{address.address}</p>
                          <p>{address.phone}</p>
                        </div>
                        <div className="address-actions">
                          {address.isDefault && (
                            <span className="default-badge">Default</span>
                          )}
                          <button 
                            className="action-btn"
                            onClick={() => handleSetDefaultAddress(address.id)}
                          >
                            Set Default
                          </button>
                          <button 
                            className="action-btn remove"
                            onClick={() => handleRemoveAddress(address.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="add-btn" onClick={handleAddAddress}>
                    <Plus className="add-icon" />
                    Add Address
                  </button>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="modal-btn secondary" onClick={() => setSettingsModal({ isOpen: false, type: null })}>
                Cancel
              </button>
              <button 
                className="modal-btn primary" 
                onClick={() => {
                  if (settingsModal.type === "Notifications") {
                    handleSaveNotifications();
                  } else if (settingsModal.type === "Privacy & Security") {
                    handleSaveSecurity();
                  } else {
                    setSettingsModal({ isOpen: false, type: null });
                  }
                }}
              >
                <Save className="save-icon" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {showLogoutConfirm && (
        <div className="modal-overlay" onClick={() => setShowLogoutConfirm(false)}>
          <div className="modal-content logout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Sign Out</h2>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to sign out of your FreshHarvest account?</p>
            </div>
            <div className="modal-footer">
              <button className="modal-btn secondary" onClick={() => setShowLogoutConfirm(false)}>
                Cancel
              </button>
              <button className="modal-btn primary" onClick={confirmLogout}>
                <LogOut className="logout-icon" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserDashboard;