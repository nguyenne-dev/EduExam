import api from '../api/client';

export const contactService = {
  submit: async (payload) => {
    return await api.post('contact', payload, { public: true });
  },
};

export default contactService;
