/**
 * The Daily Grind Café - API Client Service
 * Connects to the Express & MongoDB REST backend.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

/**
 * Fetch all available menu items from backend API
 * @param {string} [category] - Optional category filter ('coffee', 'cold_drinks', 'bakery')
 * @returns {Promise<{success: boolean, data: Array, error?: string, message?: string}>}
 */
export async function fetchMenu(category = 'all') {
  try {
    const url = new URL(`${API_BASE_URL}/api/menu`, window.location.origin);
    if (category && category !== 'all') {
      url.searchParams.set('category', category);
    }

    const response = await fetch(url.toString(), {
      headers: {
        Accept: 'application/json',
      },
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error || 'Server error',
        message: result.message || `HTTP ${response.status}: Failed to load menu.`,
        data: [],
      };
    }

    return {
      success: true,
      data: result.data || [],
      count: result.count || 0,
    };
  } catch (err) {
    return {
      success: false,
      error: 'Network error',
      message: err.message || 'Could not connect to the backend API server.',
      data: [],
    };
  }
}

/**
 * Fetch a single menu item by ID
 * @param {string} id
 */
export async function fetchMenuItemById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/menu/${encodeURIComponent(id)}`, {
      headers: { Accept: 'application/json' },
    });
    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error || 'Not found',
        message: result.message || 'Item not found',
      };
    }

    return {
      success: true,
      data: result.data,
    };
  } catch (err) {
    return {
      success: false,
      error: 'Network error',
      message: err.message,
    };
  }
}

/**
 * Submit contact inquiry to MongoDB
 * @param {{name: string, email: string, phone?: string, subject?: string, message: string}} payload
 */
export async function sendContactEnquiry(payload) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error || 'Submission failed',
        message: result.message || 'Could not save enquiry.',
      };
    }

    return {
      success: true,
      message: result.message,
      data: result.data,
    };
  } catch (err) {
    return {
      success: false,
      error: 'Network error',
      message: err.message || 'Failed to submit contact enquiry to backend.',
    };
  }
}

/**
 * Submit table reservation request to MongoDB
 * @param {{name: string, email?: string, phone?: string, date: string, time: string, guests: string, seatingArea?: string, notes?: string}} payload
 */
export async function sendReservationRequest(payload) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/reservations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error || 'Reservation failed',
        message: result.message || 'Could not submit reservation.',
      };
    }

    return {
      success: true,
      message: result.message,
      data: result.data,
    };
  } catch (err) {
    return {
      success: false,
      error: 'Network error',
      message: err.message || 'Failed to connect to reservation service.',
    };
  }
}

/**
 * Check backend health & database status
 */
export async function checkBackendHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return { status: 'error', database: 'unknown' };
    return await response.json();
  } catch {
    return { status: 'offline', database: 'offline' };
  }
}
