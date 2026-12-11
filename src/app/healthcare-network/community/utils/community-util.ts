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
