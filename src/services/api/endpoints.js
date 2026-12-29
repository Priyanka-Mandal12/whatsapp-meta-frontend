const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    profile: "/auth/profile",
  },

  clients: {
    list: "/clients",
    create: "/clients",
    details: (id) => `/clients/${id}`,
    update: (id) => `/clients/${id}`,
    delete: (id) => `/clients/${id}`,
  },

  whatsapp: {
    onboarding: (clientId) => `/clients/${clientId}/whatsapp/onboarding`,
    account: (clientId) => `/clients/${clientId}/whatsapp/account`,
  },
};

export default API_ENDPOINTS;
