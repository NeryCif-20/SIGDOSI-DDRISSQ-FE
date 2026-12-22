export const HEALTH_FACILITY_IMAGES_PER_UPLOAD = 15;
export const HEALTH_FACILITY_IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const HEALTH_FACILITY_IMAGE_MAX_SIZE = 5 * 1024 * 1024;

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
