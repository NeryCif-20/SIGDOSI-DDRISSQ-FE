export const HEALTH_FACILITY_IMAGES_PER_UPLOAD = 15;

export interface HealthFacilityImage {
  id: string;
  path: string;
}

export interface HealthFacilityImageData {
  image: File;
}

export interface HealthFacilityImagesData {
  images: File[];
}

export interface HealthFacilityImageUploadResult {
  file: File;
  image: HealthFacilityImage | null;
}

export interface ManageHealthFacilityImagesContext {
  healthFacilityId: string;
}
