import { useQuery } from '@tanstack/react-query';

import { getCurrentUser, getPackages, getSubscription } from './pricingService';

export const usePackagesQuery = () => {
  return useQuery({
    queryKey: ['pricing', 'packages'],
    queryFn: () => getPackages(),
  });
};

export const useSubscriptionPackages = () => {
  const query = usePackagesQuery();

  return {
    ...query,
    data: query.data?.filter((pkg) => pkg.type === 'subscription') ?? [],
  };
};

export const useAddonPackages = () => {
  const query = usePackagesQuery();

  return {
    ...query,
    data: query.data?.filter((pkg) => pkg.type === 'addon') ?? [],
  };
};

export const useUserPackages = () => {
  const query = usePackagesQuery();
  return {
    ...query,
    data:
      query.data?.filter(
        (p) => p.type === 'subscription' && p.binding_type === 'user',
      ) ?? [],
  };
};

export const useGuildPackages = () => {
  const query = usePackagesQuery();
  return {
    ...query,
    data:
      query.data?.filter(
        (p) => p.type === 'subscription' && p.binding_type === 'guild',
      ) ?? [],
  };
};

export const useRoomPackages = () => {
  const query = usePackagesQuery();
  return {
    ...query,
    data:
      query.data?.filter(
        (p) => p.type === 'subscription' && p.binding_type === 'room',
      ) ?? [],
  };
};

export const useUserAddons = () => {
  const query = usePackagesQuery();
  return {
    ...query,
    data:
      query.data?.filter(
        (p) =>
          p.type === 'addon' && (p.binding_type === 'user' || !p.binding_type),
      ) ?? [],
  };
};

export const useGuildAddons = () => {
  const query = usePackagesQuery();
  return {
    ...query,
    data:
      query.data?.filter(
        (p) =>
          p.type === 'addon' && (p.binding_type === 'guild' || !p.binding_type),
      ) ?? [],
  };
};

export const useRoomAddons = () => {
  const query = usePackagesQuery();
  return {
    ...query,
    data:
      query.data?.filter(
        (p) =>
          p.type === 'addon' && (p.binding_type === 'room' || !p.binding_type),
      ) ?? [],
  };
};

export const useUserSubscription = (userSerial: string | undefined) => {
  return useQuery({
    queryKey: ['pricing', 'subscription', 'user', userSerial],
    queryFn: () =>
      userSerial ? getSubscription('user', userSerial) : Promise.resolve(null),
    enabled: !!userSerial,
    staleTime: 60 * 1000,
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => getCurrentUser(),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};
