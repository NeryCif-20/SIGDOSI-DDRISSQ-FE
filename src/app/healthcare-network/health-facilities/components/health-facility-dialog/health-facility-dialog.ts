import { Component, computed, inject, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot, min, required, validate } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmTextareaImports } from '@spartan-ng/helm/textarea';
import { injectMutation, injectQuery, QueryClient } from '@tanstack/angular-query';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { firstValueFrom } from 'rxjs';
import { NumberInput } from '../../../../shared/components/number-input/number-input';
import { injectCommunityQueries } from '../../../communities/queries/inject-community-queries';
import { injectHealthFacilityTypeQueries } from '../../../health-facility-types/queries/inject-health-facility-type-queries';
import { healthFacilityKeys } from '../../queries/health-facility-keys';
import { HealthFacilityApiService } from '../../services/health-facility-api-service';
import {
  HEALTH_FACILITY_STATUS_LABELS,
  HEALTH_FACILITY_STATUSES,
  HealthFacilityData,
  HealthFacilityPayload,
  HealthFacilityStatus,
  ManageHealthFacilityContext,
  PROPERTY_STATUS_LABELS,
  PROPERTY_STATUSES,
  PROPERTY_TENURE_LABELS,
  PROPERTY_TENURES,
  PropertyStatus,
  PropertyTenure,
} from '../../types/health-facility-types';
import { toHealthFacilityData, toHealthFacilityPayload } from '../../utils/health-facility-util';
import { RichTextEditor } from '../../../../shared/components/rich-text-editor/rich-text-editor';
import { MapPointPicker } from '../../../../shared/components/map-point-picker/map-point-picker';

const DEFAULT_HEALTH_FACILITY: HealthFacilityData = {
  community: '',
  type: '',
  isHeadquarters: false,
  status: null,
  totalLandArea: 0,
  buildingFootprint: 0,
  availableExpansionArea: 0,
  propertyTenure: null,
  propertyStatus: null,
  notes: '',
  location: null,
};

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmCheckboxImports,
    HlmComboboxImports,
    HlmFieldImports,
    HlmSpinnerImports,
    HlmTextareaImports,
    HlmScrollAreaImports,
    FormRoot,
    FormField,
    NumberInput,
    NgScrollbarModule,
    RichTextEditor,
    MapPointPicker,
  ],
  selector: 'sigdosi-health-facility-dialog',
  styles: ``,
  templateUrl: './health-facility-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class HealthFacilityDialog {
  private readonly context = injectBrnDialogContext<ManageHealthFacilityContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly healthFacilityApiService = inject(HealthFacilityApiService);
  private readonly communityQueries = injectCommunityQueries();
  private readonly healthFacilityTypeQueries = injectHealthFacilityTypeQueries();
  private readonly queryClient = inject(QueryClient);

  protected readonly action = this.context.action;

  protected readonly header =
    this.context.action === 'create'
      ? {
          title: 'Agrega un establecimiento de salud',
          description: 'Completa los campos del formulario para registrar la información.',
        }
      : {
          title: 'Actualiza el establecimiento de salud',
          description: 'Edita los campos del formulario para actualizar la información.',
        };

  protected readonly communitiesQuery = injectQuery(() => this.communityQueries.lists());

  protected readonly typesQuery = injectQuery(() => this.healthFacilityTypeQueries.lists());

  protected readonly communityOptions = computed(() =>
    (this.communitiesQuery.data()?.content ?? []).map(({ id: value, name, riss }) => ({
      value,
      label: `${name} (${riss.name}, ${riss.dms.name})`,
    })),
  );

  protected readonly typeOptions = computed(() =>
    (this.typesQuery.data()?.content ?? []).map(({ id: value, name: label }) => ({
      value,
      label,
    })),
  );

  protected readonly statusOptions = HEALTH_FACILITY_STATUSES;
  protected readonly propertyTenureOptions = PROPERTY_TENURES;
  protected readonly propertyStatusOptions = PROPERTY_STATUSES;

  protected readonly getCommunityLabel = (value: string) =>
    this.communityOptions().find((community) => community.value === value)?.label ?? '';
  protected readonly getTypeLabel = (value: string) =>
    this.typeOptions().find((type) => type.value === value)?.label ?? '';
  protected readonly getStatusLabel = (value: HealthFacilityStatus) =>
    HEALTH_FACILITY_STATUS_LABELS[value];
  protected readonly getPropertyTenureLabel = (value: PropertyTenure) =>
    PROPERTY_TENURE_LABELS[value];
  protected readonly getPropertyStatusLabel = (value: PropertyStatus) =>
    PROPERTY_STATUS_LABELS[value];

  protected readonly saveMutation = injectMutation(() => ({
    mutationFn: (data: HealthFacilityPayload) => {
      const context = this.context;
      return firstValueFrom(
        context.action === 'create'
          ? this.healthFacilityApiService.create(data)
          : this.healthFacilityApiService.update(context.healthFacility.id, data),
      );
    },
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: healthFacilityKeys.all });
      this.dialogRef.close();
      toast.success(
        `Establecimiento de salud ${this.action === 'create' ? 'creado' : 'actualizado'} correctamente`,
      );
    },
  }));

  private readonly healthFacility = computed(() => {
    const context = this.context;
    return context.action === 'create'
      ? { ...DEFAULT_HEALTH_FACILITY }
      : toHealthFacilityData(context.healthFacility);
  });

  private readonly healthFacilityModel = linkedSignal(() => this.healthFacility());

  protected readonly healthFacilityForm = form(
    this.healthFacilityModel,
    (path) => {
      required(path.community, { message: 'La comunidad es obligatoria' });
      required(path.type, { message: 'El tipo es obligatorio' });
      required(path.status, { message: 'El estado es obligatorio' });
      required(path.totalLandArea, { message: 'El terreno total es obligatorio' });
      min(path.totalLandArea, 0, {
        message: 'El terreno total debe ser un número positivo o cero',
      });
      validate(path.totalLandArea, ({ value, valueOf }) => {
        const used =
          (valueOf(path.buildingFootprint) ?? 0) + (valueOf(path.availableExpansionArea) ?? 0);
        return (value() ?? 0) < used
          ? {
              kind: 'totalLandAreaExceeded',
              message:
                'El terreno total debe ser mayor o igual a la suma del área construida y de expansión',
            }
          : null;
      });
      required(path.buildingFootprint, { message: 'El área construida es obligatoria' });
      min(path.buildingFootprint, 0, {
        message: 'El área construida debe ser un número positivo o cero',
      });
      required(path.availableExpansionArea, { message: 'El área de expansión es obligatoria' });
      min(path.availableExpansionArea, 0, {
        message: 'El área de expansión debe ser un número positivo o cero',
      });
      required(path.propertyTenure, { message: 'La tenencia es obligatoria' });
      required(path.propertyStatus, { message: 'El estado del inmueble es obligatorio' });
    },
    {
      submission: {
        action: async (form) => {
          const payload = toHealthFacilityPayload(form().value(), this.action === 'update');
          await this.saveMutation.mutateAsync(payload);
        },
      },
    },
  );
}
