import { HealthFacility } from '../../../healthcare-network/health-facilities/types/health-facility-types';
import { Pageable } from '../../../shared/types/pagination-types';
import { Range } from '../../../shared/types/range-types';

export const REQUEST_STATUSES = ['TO_DO', 'IN_PROGRESS', 'DONE'] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const REQUEST_STATUS_LABELS: Record<RequestStatus, string> = {
  TO_DO: 'Pendiente',
  IN_PROGRESS: 'En progreso',
  DONE: 'Finalizada',
};

export const REQUEST_SORT_VALUES = ['requestedDate,desc', 'referenceCode,desc'] as const;

export type RequestSortValue = (typeof REQUEST_SORT_VALUES)[number];

export const REQUESTER_NAME_MAX_LENGTH = 100;

export const REQUESTER_EMAIL_MAX_LENGTH = 100;

export const REQUESTER_POSITION_MAX_LENGTH = 50;

export const REQUEST_ROOMS_MAX = 32767;

export const REQUEST_COST_MAX = 99999999.99;

export interface RequestData {
  healthFacility: string;
  requesterName: string;
  requesterEmail: string;
  requesterPhoneNumber: string;
  requesterOfficialPosition: string;
  requesterFunctionalPosition: string;
  roomsToExpand: number | null;
  aproximateCost: number | null;
  requestedDate: Date | null;
  notes: string;
}

export interface RequestUpdatePayload {
  requesterName: string;
  requesterEmail: string;
  requesterPhoneNumber: string;
  requesterOfficialPosition: string;
  requesterFunctionalPosition: string;
  roomsToExpand: number;
  aproximateCost: number;
  requestedDate: string;
  notes: string | null;
}

export interface RequestPayload extends RequestUpdatePayload {
  healthFacility: string;
  status: RequestStatus;
}

export interface Request {
  id: string;
  healthFacility: HealthFacility;
  referenceCode: string;
  requesterName: string;
  requesterEmail: string;
  requesterPhoneNumber: string;
  requesterOfficialPosition: string;
  requesterFunctionalPosition: string;
  roomsToExpand: number;
  aproximateCost: number;
  notes: string | null;
  status: RequestStatus;
  requestedDate: string;
}

export interface RequestQueryParams extends Pageable<RequestSortValue> {
  search?: string;
  dms?: string[];
  riss?: string[];
  communities?: string[];
  healthFacilities?: string[];
  minAproximateCost?: number | null;
  maxAproximateCost?: number | null;
  minRoomsToExpand?: number | null;
  maxRoomsToExpand?: number | null;
  minRequestedDate?: string;
  maxRequestedDate?: string;
}

export interface RequestFiltersResponse {
  aproximateCost: Range<number | null>;
  roomsToExpand: Range<number | null>;
  requestedDate: Range<string | null>;
}

export interface RequestStatusChange {
  request: Request;
  status: RequestStatus;
}

interface CreateRequestContext {
  action: 'create';
  healthFacility?: HealthFacility;
}

interface UpdateRequestContext {
  action: 'update';
  request: Request;
}

interface DeleteRequestContext {
  action: 'delete';
  request: Request;
  onDeleted?: () => Promise<boolean>;
}

export type ManageRequestContext =
  CreateRequestContext | UpdateRequestContext | DeleteRequestContext;
