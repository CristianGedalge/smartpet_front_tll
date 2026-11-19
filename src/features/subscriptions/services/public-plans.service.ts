import { apiClient } from '../../../api/axios.instance';
import { ENDPOINTS } from '../../../api/endpoints';
import type { Plan } from '../../../types';

export const publicPlansService = {
  async list(signal?: AbortSignal) {
    const { data } = await apiClient.get<Plan[]>(ENDPOINTS.PAGOS.PLANES_PUBLICOS, {
      signal,
    });
    return data;
  },
};
