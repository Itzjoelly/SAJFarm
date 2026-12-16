import { createClient } from '@supabase/supabase-js';

// Supabase publishable keys are public client identifiers. Never bundle a server key.
const projectUrl = 'https://ulkxicpjbfivntlarwqu.supabase.co';
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || projectUrl;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY ||
  (supabaseUrl === projectUrl ? 'sb_publishable_yYxMH0It-rS4yxZlUgVI3w_SkAeMb5G' : '');

const configured = /^https:\/\/[a-z0-9]{20}\.supabase\.co\/?$/.test(supabaseUrl)
  && /^(sb_publishable_|eyJ)/.test(publishableKey);

export const supabase = configured ? createClient(supabaseUrl, publishableKey) : null;

// Customer accounts use Supabase Auth. Do not activate legacy tables just by enabling Auth.
export const isSupabaseConfigured = () => Boolean(supabase) && import.meta.env.VITE_ENABLE_STORE_TABLES === 'true';

// ==========================================
// SUPABASE DATABASE OPERATIONS FOR SAJFARM
// ==========================================

/**
 * Fetch all orders from Supabase (or fallback to null if not configured)
 */
export async function dbFetchOrders() {
  if (!isSupabaseConfigured() || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetch orders warning:', error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.warn('Failed to query Supabase orders:', err);
    return null;
  }
}

/**
 * Save new order into Supabase
 */
export async function dbInsertOrder(order) {
  if (!isSupabaseConfigured() || !supabase) return false;
  try {
    const payload = {
      id: order.id,
      customer_name: order.customerName,
      phone: order.phone,
      email: order.email,
      date: order.date || new Date().toLocaleString(),
      state: order.state,
      area: order.area,
      address: order.address,
      mandatory_fallback: order.mandatoryFallback,
      van_accessibility: order.vanAccessibility,
      items: order.items,
      delivery_fee: order.deliveryFee,
      total_amount: order.totalAmount,
      payment_method: order.paymentMethod,
      payment_status: order.paymentStatus,
      status: order.status,
      driver_name: order.driverName,
      driver_phone: order.driverPhone,
      van_plate: order.vanPlate,
      estimated_arrival: order.estimatedArrival,
      timeline: order.timeline
    };

    const { error } = await supabase.from('orders').insert([payload]);
    if (error) {
      console.warn('Supabase insert order warning:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Failed to insert order to Supabase:', err);
    return false;
  }
}

/**
 * Update order status and timeline in Supabase
 */
export async function dbUpdateOrderStatus(orderId, newStatus, newTimeline) {
  if (!isSupabaseConfigured() || !supabase) return false;
  try {
    const { error } = await supabase
      .from('orders')
      .update({
        status: newStatus,
        timeline: newTimeline
      })
      .eq('id', orderId);

    if (error) {
      console.warn('Supabase update order status warning:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Failed to update order status in Supabase:', err);
    return false;
  }
}

/**
 * Fetch all pre-order waitlist records from Supabase
 */
export async function dbFetchWaitlist() {
  if (!isSupabaseConfigured() || !supabase) return [];
  try {
    const { data, error } = await supabase
      .from('waitlist')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) return [];
    return data || [];
  } catch {
    return [];
  }
}

/**
 * Save Coming Soon waitlist / pre-order entry into Supabase
 */
export async function dbSaveWaitlistEntry(entry) {
  if (!isSupabaseConfigured() || !supabase) return false;
  try {
    const { error } = await supabase.from('waitlist').insert([
      {
        product_id: entry.productId,
        product_name: entry.productName,
        full_name: entry.name,
        phone: entry.phone,
        state: entry.state
      }
    ]);
    return !error;
  } catch (err) {
    console.warn('Failed to save waitlist entry to Supabase:', err);
    return false;
  }
}
