// Simple toast utility for notifications
type ToastType = 'success' | 'error' | 'info';

interface ToastOptions {
  duration?: number;
}

export const toast = {
  success: (message: string, options?: ToastOptions) => {
    showToast(message, 'success', options);
  },
  error: (message: string, options?: ToastOptions) => {
    showToast(message, 'error', options);
  },
  info: (message: string, options?: ToastOptions) => {
    showToast(message, 'info', options);
  }
};

function showToast(message: string, type: ToastType, options?: ToastOptions) {
  // Create toast element
  const toastContainer = getOrCreateToastContainer();
  const toastEl = document.createElement('div');
  
  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500'
  }[type];

  toastEl.className = `${bgColor} text-white px-6 py-3 rounded-lg shadow-lg mb-2 transform transition-all duration-300 translate-x-full opacity-0`;
  toastEl.textContent = message;
  
  toastContainer.appendChild(toastEl);
  
  // Animate in
  requestAnimationFrame(() => {
    toastEl.classList.remove('translate-x-full', 'opacity-0');
  });
  
  // Remove after duration
  const duration = options?.duration || 3000;
  setTimeout(() => {
    toastEl.classList.add('translate-x-full', 'opacity-0');
    setTimeout(() => {
      if (toastEl.parentNode) {
        toastEl.parentNode.removeChild(toastEl);
      }
    }, 300);
  }, duration);
}

function getOrCreateToastContainer(): HTMLElement {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed top-4 right-4 z-50 max-w-sm';
    document.body.appendChild(container);
  }
  return container;
}