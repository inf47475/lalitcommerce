export function isCartEmpty(cart) {
  return cart ? cart.totalQuantity < 1 : true;
}

export function shouldShowFreeShipping(subtotal, isEmpty) {
  const numericSubtotal = Number(subtotal);
  return !isEmpty
    && subtotal !== null
    && subtotal !== undefined
    && subtotal !== ''
    && Number.isFinite(numericSubtotal)
    && numericSubtotal < 50;
}

export function updateFreeShippingVisibility(message, subtotal, isEmpty) {
  if (message) {
    message.hidden = !shouldShowFreeShipping(subtotal, isEmpty);
  }
}

export function renderFreeShippingMessage(ctx, subtotal, isEmpty) {
  const wrapper = document.createElement('div');
  wrapper.className = 'free-shipping-wrapper';

  const message = document.createElement('p');
  message.className = 'free-shipping-message';
  message.textContent = '🚚 Free shipping on orders over $50';
  updateFreeShippingVisibility(message, subtotal, isEmpty);

  wrapper.appendChild(message);
  ctx.appendChild(wrapper);
}
