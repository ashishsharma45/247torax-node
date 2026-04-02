import { useCallback } from 'react';

import { toastr } from '@/utils/sweetalert';

export const useAlert = () => {
  const toast = useCallback((title: string, icon: any) => {
    return toastr(title, icon);
  }, []);

  return { toast };
};
