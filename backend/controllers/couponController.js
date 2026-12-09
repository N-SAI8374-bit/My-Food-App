import { validCoupons } from '../data/foodData.js';

/**
 * Validate a coupon code against the order subtotal and compute discount.
 */
export function validateCoupon(req, res) {
  try {
    const { code, subtotal = 0 } = req.body || {};

    if (!code) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a coupon code',
      });
    }

    const cleanCode = code.trim().toUpperCase();
    const coupon = validCoupons[cleanCode];

    if (!coupon) {
      return res.status(400).json({
        success: false,
        message: `Invalid coupon code "${cleanCode}". Try FEAST20 or TASTY50.`,
      });
    }

    if (subtotal < coupon.minOrder) {
      return res.status(400).json({
        success: false,
        message: `Add items worth ₹${coupon.minOrder - subtotal} more to use ${cleanCode}!`,
      });
    }

    let discount = 0;
    if (coupon.discountPercent) {
      discount = Math.round((subtotal * coupon.discountPercent) / 100);
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
      }
    } else if (coupon.discountAmount) {
      discount = coupon.discountAmount;
    }

    return res.json({
      success: true,
      code: cleanCode,
      discount,
      freeDelivery: !!coupon.freeDelivery,
      message: `Coupon ${cleanCode} applied successfully! You saved ₹${discount}`,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Coupon validation failed',
    });
  }
}
