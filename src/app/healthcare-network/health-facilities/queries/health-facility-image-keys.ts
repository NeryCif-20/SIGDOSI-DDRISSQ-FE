export const healthFacilityImageKeys = {
  all: ['healthFacilityImages'] as const,
  lists: () => [...healthFacilityImageKeys.all, 'list'] as const,
  list: (healthFacilityId: string) =>
    [...healthFacilityImageKeys.lists(), healthFacilityId] as const,
};
