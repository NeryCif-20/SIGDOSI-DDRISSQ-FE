import { Component, computed, inject, linkedSignal } from '@angular/core';
import {
  email,
  form,
  FormField,
  FormRoot,
  max,
  maxLength,
  min,
  pattern,
  required,
  validate,
} from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDatePickerImports } from '@spartan-ng/helm/date-picker';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { firstValueFrom, map } from 'rxjs';
import { HealthFacilitySelector } from '../../../../healthcare-network/health-facilities/components/health-facility-selector/health-facility-selector';
import { toHealthFacilityLabel } from '../../../../healthcare-network/health-facilities/utils/health-facility-util';
import { NumberInput } from '../../../../shared/components/number-input/number-input';
import { RichTextEditor } from '../../../../shared/components/rich-text-editor/rich-text-editor';
import { CALENDAR_I18N_PROVIDER } from '../../../../shared/utils/calendar-util';
import { parseDisplayDate, toDisplayDate, toIsoDate } from '../../../../shared/utils/date-util';
import { PHONE_NUMBER_PATTERN } from '../../../../shared/validations/patterns';
import { requestKeys } from '../../queries/request-keys';
import { RequestApiService } from '../../services/request-api-service';
import {
  ManageRequestContext,
  REQUEST_COST_MAX,
  REQUEST_ROOMS_MAX,
  RequestData,
  REQUESTER_EMAIL_MAX_LENGTH,
  REQUESTER_NAME_MAX_LENGTH,
  REQUESTER_POSITION_MAX_LENGTH,
} from '../../types/request-types';
import { toRequestData, toRequestPayload } from '../../utils/request-util';

const DEFAULT_REQUEST: RequestData = {
  healthFacility: '',
  requesterName: '',
  requesterEmail: '',
  requesterPhoneNumber: '',
  requesterOfficialPosition: '',
  requesterFunctionalPosition: '',
  roomsToExpand: null,
  aproximateCost: null,
  requestedDate: null,
  notes: '',
};

const NOT_BLANK_PATTERN = /\S/;

const TWO_DECIMALS_PATTERN = /^\d+(\.\d{1,2})?$/;

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmDatePickerImports,
    HlmFieldImports,
    HlmInputImports,
    HlmScrollAreaImports,
    HlmSpinnerImports,
    NgScrollbarModule,
    NgxMaskDirective,
    FormRoot,
    FormField,
    NumberInput,
    HealthFacilitySelector,
    RichTextEditor,
  ],
  selector: 'sigdosi-request-dialog',
  styles: ``,
  templateUrl: './request-dialog.html',
  host: {
    class: 'flex flex-col gap-4 min-w-0',
  },
  providers: [provideNgxMask(), CALENDAR_I18N_PROVIDER],
})
export class RequestDialog {
  private readonly context = injectBrnDialogContext<ManageRequestContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly requestApiService = inject(RequestApiService);
  private readonly queryClient = inject(QueryClient);

  protected readonly action = this.context.action;
  protected readonly today = new Date();
  protected readonly formatDate = toDisplayDate;
  protected readonly parseDate = parseDisplayDate;

  protected readonly healthFacilityLabel = computed(() => {
    const context = this.context;
    const healthFacility =
      context.action === 'create' ? context.healthFacility : context.request.healthFacility;
    return healthFacility && toHealthFacilityLabel(healthFacility);
  });

  protected readonly header = computed(() => {
    switch (this.context.action) {
      case 'delete':
        return {
          title: '¿Estás seguro?',
          description:
            'Esta acción no se puede deshacer. Esto eliminará permanentemente la solicitud.',
        };
      case 'create':
        return {
          title: 'Registra una solicitud',
          description: 'Completa los campos del formulario para registrar la información.',
        };
      default:
        return {
          title: 'Actualiza la solicitud',
          description: 'Edita los campos del formulario para registrar la información.',
        };
    }
  });

  private readonly request = computed<RequestData>(() => {
    const context = this.context;
    return context.action === 'create'
      ? { ...DEFAULT_REQUEST, healthFacility: context.healthFacility?.id ?? '' }
      : toRequestData(context.request);
  });

  private readonly requestModel = linkedSignal(() => this.request());

  protected readonly manageMutation = injectMutation(() => {
    const context = this.context;
    return {
      mutationFn: (data: RequestData | null) => {
        if (context.action === 'delete') {
          return firstValueFrom(this.requestApiService.delete(context.request.id));
        }
        const request = data ?? this.requestModel();
        const payload = toRequestPayload(request, context.action === 'update');
        return firstValueFrom(
          (context.action === 'create'
            ? this.requestApiService.create({
                ...payload,
                healthFacility: request.healthFacility,
                status: 'TO_DO',
              })
            : this.requestApiService.update(context.request.id, payload)
          ).pipe(map(() => void 0)),
        );
      },
      onSuccess: async () => {
        this.queryClient.invalidateQueries({ queryKey: requestKeys.lists() });
        this.queryClient.invalidateQueries({ queryKey: requestKeys.filters() });
        if (context.action === 'update') {
          this.queryClient.invalidateQueries({
            queryKey: requestKeys.detail(context.request.id),
          });
        }
        this.dialogRef.close();
        toast.success(`Solicitud ${this.resolveManagedText()} correctamente`);
        if (context.action === 'delete') {
          await context.onDeleted?.();
          this.queryClient.removeQueries({ queryKey: requestKeys.detail(context.request.id) });
        }
      },
    };
  });

  protected readonly isBusy = computed(
    () => this.manageMutation.isPending() || this.manageMutation.isSuccess(),
  );

  protected readonly requestForm = form(
    this.requestModel,
    (path) => {
      required(path.healthFacility, { message: 'El establecimiento de salud es obligatorio' });
      required(path.requesterName, { message: 'El nombre del solicitante es obligatorio' });
      pattern(path.requesterName, NOT_BLANK_PATTERN, {
        message: 'El nombre del solicitante no puede estar en blanco',
      });
      maxLength(path.requesterName, REQUESTER_NAME_MAX_LENGTH, {
        message: `El nombre no puede superar los ${REQUESTER_NAME_MAX_LENGTH} caracteres`,
      });
      required(path.requesterEmail, { message: 'El correo electrónico es obligatorio' });
      email(path.requesterEmail, { message: 'El correo electrónico no es válido' });
      maxLength(path.requesterEmail, REQUESTER_EMAIL_MAX_LENGTH, {
        message: `El correo no puede superar los ${REQUESTER_EMAIL_MAX_LENGTH} caracteres`,
      });
      required(path.requesterPhoneNumber, { message: 'El número de teléfono es obligatorio' });
      pattern(path.requesterPhoneNumber, PHONE_NUMBER_PATTERN, {
        message: 'El número de teléfono debe tener 8 dígitos',
      });
      required(path.requesterOfficialPosition, { message: 'El puesto oficial es obligatorio' });
      pattern(path.requesterOfficialPosition, NOT_BLANK_PATTERN, {
        message: 'El puesto oficial no puede estar en blanco',
      });
      maxLength(path.requesterOfficialPosition, REQUESTER_POSITION_MAX_LENGTH, {
        message: `El puesto oficial no puede superar los ${REQUESTER_POSITION_MAX_LENGTH} caracteres`,
      });
      required(path.requesterFunctionalPosition, { message: 'El puesto funcional es obligatorio' });
      pattern(path.requesterFunctionalPosition, NOT_BLANK_PATTERN, {
        message: 'El puesto funcional no puede estar en blanco',
      });
      maxLength(path.requesterFunctionalPosition, REQUESTER_POSITION_MAX_LENGTH, {
        message: `El puesto funcional no puede superar los ${REQUESTER_POSITION_MAX_LENGTH} caracteres`,
      });
      required(path.roomsToExpand, { message: 'Los ambientes a ampliar son obligatorios' });
      min(path.roomsToExpand, 0, { message: 'Los ambientes no pueden ser negativos' });
      max(path.roomsToExpand, REQUEST_ROOMS_MAX, {
        message: `Los ambientes no pueden ser más de ${REQUEST_ROOMS_MAX}`,
      });
      validate(path.roomsToExpand, ({ value }) => {
        const rooms = value();
        return rooms === null || Number.isInteger(rooms)
          ? null
          : { kind: 'integer', message: 'Los ambientes deben ser un número entero' };
      });
      required(path.aproximateCost, { message: 'El costo aproximado es obligatorio' });
      min(path.aproximateCost, 0, { message: 'El costo no puede ser negativo' });
      max(path.aproximateCost, REQUEST_COST_MAX, {
        message: `El costo no puede ser mayor a ${REQUEST_COST_MAX}`,
      });
      validate(path.aproximateCost, ({ value }) => {
        const cost = value();
        return cost === null || cost < 0 || TWO_DECIMALS_PATTERN.test(String(cost))
          ? null
          : { kind: 'decimals', message: 'El costo admite como máximo 2 decimales' };
      });
      required(path.requestedDate, { message: 'La fecha de solicitud es obligatoria' });
      validate(path.requestedDate, ({ value }) => {
        const date = value();
        return date && toIsoDate(date) > toIsoDate(new Date())
          ? { kind: 'futureDate', message: 'La fecha de solicitud no puede ser futura' }
          : null;
      });
    },
    {
      submission: {
        action: async (form) => {
          await this.manageMutation.mutateAsync(form().value());
        },
      },
    },
  );

  private resolveManagedText() {
    switch (this.context.action) {
      case 'create':
        return 'registrada';
      case 'update':
        return 'actualizada';
      default:
        return 'eliminada';
    }
  }
}
