import { BuildingElement } from '../../../catalogs/building-elements/types/building-element-types';
import { BuildingMaterial } from '../../../catalogs/building-materials/types/building-material-types';

export interface FacilityElementData {
  buildingElement: string;
  buildingMaterial: string;
}

export interface FacilityElementPayload {
  buildingElement: string;
  buildingMaterial: string | null;
}

export interface FacilityElement {
  id: string;
  buildingElement: BuildingElement;
  buildingMaterial: BuildingMaterial | null;
}

export interface FacilityElementQueryParams {
  search?: string;
  buildingMaterials?: string[];
}

interface CreateFacilityElementContext {
  action: 'create';
  healthFacilityId: string;
}

interface UpdateFacilityElementContext {
  action: 'update';
  healthFacilityId: string;
  facilityElement: FacilityElement;
}

interface DeleteFacilityElementContext {
  action: 'delete';
  healthFacilityId: string;
  facilityElement: FacilityElement;
}

export type ManageFacilityElementContext =
  CreateFacilityElementContext | UpdateFacilityElementContext | DeleteFacilityElementContext;
