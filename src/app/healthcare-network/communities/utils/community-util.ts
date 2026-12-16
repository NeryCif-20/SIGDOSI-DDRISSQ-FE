import { Community, CommunityData } from '../types/community-types';

export function toCommunityData(community: Community): CommunityData {
  return {
    riss: community.riss.id,
    name: community.name,
    territory: community.territory,
    sector: community.sector,
    population: community.population,
  };
}

export function normalizeCommunities(
  selectedCommunities: string[],
  selectedDms: string[],
  selectedRiss: string[],
  communities: Community[],
) {
  if ((!selectedDms.length && !selectedRiss.length) || !selectedCommunities.length) {
    return selectedCommunities;
  }
  const allowed = new Set(
    communities
      .filter(
        ({ riss }) =>
          (!selectedDms.length || selectedDms.includes(riss.dms.id)) &&
          (!selectedRiss.length || selectedRiss.includes(riss.id)),
      )
      .map(({ id }) => id),
  );
  return selectedCommunities.filter((id) => allowed.has(id));
}
