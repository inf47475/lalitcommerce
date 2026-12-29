export function createImageMagnifier() {
  const wrapper = document.createElement('span');
  wrapper.className = 'product-details__image-magnifier';

  wrapper.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;

    const image = wrapper.querySelector('img');
    const bounds = wrapper.getBoundingClientRect();
    if (!image || !bounds.width || !bounds.height) return;

    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    image.style.transformOrigin = `${x}% ${y}%`;
    wrapper.classList.add('product-details__image-magnifier--active');
  });

  wrapper.addEventListener('pointerleave', () => {
    wrapper.classList.remove('product-details__image-magnifier--active');
  });

  return wrapper;
}