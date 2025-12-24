import { createContext, useContext, useState, useEffect } from 'react';
import { ordersAPI, inquiriesAPI } from '../services/api';

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem('adminToken') !== null;
  });

  const [orders, setOrders] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch orders from database
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) return;
      
      const response = await ordersAPI.getAll();
      setOrders(response.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  // Fetch inquiries from database
  const fetchInquiries = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) return;
      
      const response = await inquiriesAPI.getAll();
      setInquiries(response.inquiries || []);
    } catch (error) {
      console.error('Error fetching inquiries:', error);
    }
  };

  // Fetch data when admin logs in
  useEffect(() => {
    if (isAdminLoggedIn) {
      fetchOrders();
      fetchInquiries();
    }
  }, [isAdminLoggedIn]);

  // Poll for new orders every 30 seconds when logged in
  useEffect(() => {
    if (!isAdminLoggedIn) return;

    const interval = setInterval(() => {
      fetchOrders();
      fetchInquiries();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [isAdminLoggedIn]);

  const adminLogin = async (token) => {
    setIsAdminLoggedIn(true);
    localStorage.setItem('adminToken', token);
    // Fetch data immediately after login
    await fetchOrders();
    await fetchInquiries();
  };

  const adminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('adminToken');
    setOrders([]);
    setInquiries([]);
  };

  const updateOrderStatus = async (orderId, statusData) => {
    try {
      await ordersAPI.updateStatus(orderId, statusData);
      // Refresh orders after update
      await fetchOrders();
    } catch (error) {
      console.error('Error updating order:', error);
      throw error;
    }
  };

  const markInquiryAsRead = async (inquiryId) => {
    try {
      await inquiriesAPI.updateStatus(inquiryId, { status: 'read' });
      // Refresh inquiries after update
      await fetchInquiries();
    } catch (error) {
      console.error('Error updating inquiry:', error);
      throw error;
    }
  };

  return (
    <AdminContext.Provider
      value={{
        isAdminLoggedIn,
        adminLogin,
        adminLogout,
        orders,
        updateOrderStatus,
        inquiries,
        markInquiryAsRead,
        fetchOrders,
        fetchInquiries,
        loading,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};
