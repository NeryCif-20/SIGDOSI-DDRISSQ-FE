import { Range } from '../../../shared/types/range-types';
import { toDate, toIsoDate } from '../../../shared/utils/date-util';
import { Request, RequestData, RequestUpdatePayload } from '../types/request-types';

export function toRequestData(request: Request): RequestData {
  return {
    healthFacility: request.healthFacility.id,
    requesterName: request.requesterName,
    requesterEmail: request.requesterEmail,
    requesterPhoneNumber: request.requesterPhoneNumber,
    requesterOfficialPosition: request.requesterOfficialPosition,
    requesterFunctionalPosition: request.requesterFunctionalPosition,
    roomsToExpand: request.roomsToExpand,
    aproximateCost: request.aproximateCost,
    requestedDate: toDate(request.requestedDate),
    notes: request.notes ?? '',
  };
}

export function toRequestPayload(data: RequestData, isUpdate: boolean): RequestUpdatePayload {
  const notes = data.notes.trim();
  return {
    requesterName: data.requesterName.trim(),
    requesterEmail: data.requesterEmail.trim(),
    requesterPhoneNumber: data.requesterPhoneNumber,
    requesterOfficialPosition: data.requesterOfficialPosition.trim(),
    requesterFunctionalPosition: data.requesterFunctionalPosition.trim(),
    roomsToExpand: data.roomsToExpand!,
    aproximateCost: data.aproximateCost!,
    requestedDate: toIsoDate(data.requestedDate!),
    notes: isUpdate ? notes : notes || null,
  };
}

export function isIsoDate(value: string) {
  const time = Date.parse(value);
  return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === value;
}

export function toBounds({ min, max }: Range<number | null>): Range<number> {
  return { min: min ?? 0, max: max ?? 0 };
}
