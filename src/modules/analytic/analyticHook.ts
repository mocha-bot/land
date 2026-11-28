import { useQuery } from '@tanstack/react-query';

export const useAnalyticQuery = () => {
  return useQuery({
    queryKey: ['analytic'],
    // Load the service (and the axios + zod it pulls in) on demand: the home
    // page only needs it for the stats bar, which fetches after first paint.
    queryFn: () =>
      import('./analyticService').then(({ getAnalytic }) => getAnalytic()),
    staleTime: 5 * 60 * 1000, // 5 min; analytic updates every 6h via cron
  });
};
