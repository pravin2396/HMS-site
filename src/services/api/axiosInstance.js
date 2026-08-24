import axios from 'axios';
import { 
  getCollection, 
  addItemToCollection, 
  updateItemInCollection, 
  deleteItemFromCollection 
} from './mockDatabase';

/**
 * Enterprise Axios Instance with Request/Response Interceptors,
 * JWT Auth header injection, error normalization, and Mock REST Adapter.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request Interceptor: Attach Auth Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('medpulse_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle Global Errors (401, 403, 500)
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Auto logout trigger or redirect logic
      localStorage.removeItem('medpulse_auth_token');
      localStorage.removeItem('medpulse_current_user');
      window.dispatchEvent(new Event('auth:unauthorized'));
    }
    return Promise.reject(error);
  }
);

/**
 * Universal Mock REST Handler
 * Simulates real network latency and HTTP responses (GET, POST, PUT, PATCH, DELETE)
 */
export const mockRestRequest = async (method, resourceKey, options = {}) => {
  const { id, data, params = {}, delay = 250 } = options;

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, delay));

  try {
    switch (method.toUpperCase()) {
      case 'GET': {
        if (id) {
          const list = getCollection(resourceKey);
          const found = list.find((item) => String(item.id) === String(id));
          if (!found) {
            const error = new Error(`Resource '${resourceKey}' with ID '${id}' not found`);
            error.status = 404;
            throw error;
          }
          return { data: found, status: 200 };
        }

        let list = getCollection(resourceKey);

        // Search filtering (q param)
        if (params.q) {
          const query = params.q.toLowerCase().trim();
          list = list.filter((item) =>
            Object.values(item).some(
              (val) => typeof val === 'string' && val.toLowerCase().includes(query)
            )
          );
        }

        // Custom filters
        if (params.filter) {
          Object.keys(params.filter).forEach((key) => {
            if (params.filter[key] && params.filter[key] !== 'All') {
              list = list.filter((item) => String(item[key]) === String(params.filter[key]));
            }
          });
        }

        // Sorting
        if (params.sortBy) {
          const { sortBy, order = 'asc' } = params;
          list.sort((a, b) => {
            if (a[sortBy] < b[sortBy]) return order === 'asc' ? -1 : 1;
            if (a[sortBy] > b[sortBy]) return order === 'asc' ? 1 : -1;
            return 0;
          });
        }

        // Pagination
        const total = list.length;
        const page = parseInt(params.page, 10) || 1;
        const limit = parseInt(params.limit, 10) || 10;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedData = list.slice(startIndex, endIndex);

        return {
          data: {
            items: paginatedData,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit) || 1,
          },
          status: 200,
        };
      }

      case 'POST': {
        if (!data) {
          const error = new Error('Payload is required for POST');
          error.status = 400;
          throw error;
        }
        const created = addItemToCollection(resourceKey, data);
        return { data: created, status: 201 };
      }

      case 'PUT':
      case 'PATCH': {
        if (!id) {
          const error = new Error('Resource ID is required for update');
          error.status = 400;
          throw error;
        }
        const updated = updateItemInCollection(resourceKey, id, data);
        if (!updated) {
          const error = new Error(`Resource '${resourceKey}' with ID '${id}' not found`);
          error.status = 404;
          throw error;
        }
        return { data: updated, status: 200 };
      }

      case 'DELETE': {
        if (!id) {
          const error = new Error('Resource ID is required for delete');
          error.status = 400;
          throw error;
        }
        deleteItemFromCollection(resourceKey, id);
        return { data: { success: true, message: 'Deleted successfully' }, status: 200 };
      }

      default:
        throw new Error(`Unsupported HTTP method: ${method}`);
    }
  } catch (err) {
    console.error(`Mock REST Error [${method} ${resourceKey}]:`, err);
    throw err;
  }
};

export default api;
