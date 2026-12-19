import { Component, computed, inject, linkedSignal } from '@angular/core';
import { applyWhen, form, FormField, FormRoot, required } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { injectMutation, injectQuery, QueryClient } from '@tanstack/angular-query';
import { firstValueFrom, map } from 'rxjs';
import { injectBuildingElementQueries } from '../../../../catalogs/building-elements/queries/inject-building-element-queries';
import { injectBuildingMaterialQueries } from '../../../../catalogs/building-materials/queries/inject-building-material-queries';
import { facilityElementKeys } from '../../queries/facility-element-keys';
import { FacilityElementApiService } from '../../services/facility-element-api-service';
import {
  FacilityElementData,
  ManageFacilityElementContext,
} from '../../types/facility-element-types';
import { toFacilityElementData, toFacilityElementPayload } from '../../utils/facility-element-util';

const DEFAULT_FACILITY_ELEMENT: FacilityElementData = {
  buildingElement: '',
  buildingMaterial: '',
};

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmComboboxImports,
    HlmFieldImports,
    HlmSpinnerImports,
    FormRoot,
    FormField,
  ],
  selector: 'sigdosi-facility-element-dialog',
  styles: ``,
  templateUrl: './facility-element-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class FacilityElementDialog {
  private readonly context = injectBrnDialogContext<ManageFacilityElementContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly facilityElementApiService = inject(FacilityElementApiService);
  private readonly buildingElementQueries = injectBuildingElementQueries();
  private readonly buildingMaterialQueries = injectBuildingMaterialQueries();
  private readonly queryClient = inject(QueryClient);

  protected readonly buildingElementQuery = injectQuery(() => this.buildingElementQueries.lists());
  protected readonly buildingMaterialQuery = injectQuery(() =>
    this.buildingMaterialQueries.lists(),
  );

  protected readonly buildingElementOptions = computed(() =>
    (this.buildingElementQuery.data()?.content ?? []).map(({ id: value, name: label }) => ({
      value,
      label,
    })),
  );

  protected readonly buildingMaterialOptions = computed(() =>
    (this.buildingMaterialQuery.data()?.content ?? []).map(({ id: value, code, name }) => ({
      value,
      label: `${code} - ${name}`,
    })),
  );

  protected readonly getBuildingElementLabel = (value: string) =>
    this.buildingElementOptions().find((option) => option.value === value)?.label ?? '';

  protected readonly getBuildingMaterialLabel = (value: string) =>
    this.buildingMaterialOptions().find((option) => option.value === value)?.label ?? '';

  protected readonly action = this.context.action;

  protected readonly header = computed(() => {
    switch (this.context.action) {
      case 'delete':
        return {
          title: '¿Estás seguro?',
          description:
            'Esta acción no se puede deshacer. Esto eliminará permanentemente el elemento del establecimiento.',
        };
      case 'create':
        return {
          title: 'Agrega un elemento al establecimiento',
          description: 'Completa los campos del formulario para registrar la información.',
        };
      default:
        return {
          title: 'Actualiza el elemento del establecimiento',
          description: 'Edita los campos del formulario para registrar la información.',
        };
    }
  });

  private readonly facilityElement = computed<FacilityElementData>(() => {
    const context = this.context;
    return context.action === 'create'
      ? { ...DEFAULT_FACILITY_ELEMENT }
      : toFacilityElementData(context.facilityElement);
  });

  private readonly facilityElementModel = linkedSignal(() => this.facilityElement());

  protected readonly hasBuildingMaterial = computed(
    () =>
      this.buildingElementQuery
        .data()
        ?.content.find(({ id }) => id === this.facilityElementModel().buildingElement)
        ?.hasBuildingMaterial ?? false,
  );

  protected readonly manageMutation = injectMutation(() => {
    const context = this.context;
    return {
      mutationFn: (data?: FacilityElementData) => {
        if (data === undefined && context.action === 'delete') {
          return firstValueFrom(
            this.facilityElementApiService.delete(
              context.healthFacilityId,
              context.facilityElement.id,
            ),
          );
        }
        const payload = toFacilityElementPayload(data!, this.hasBuildingMaterial());
        return firstValueFrom(
          (context.action === 'create'
            ? this.facilityElementApiService.create(context.healthFacilityId, payload)
            : this.facilityElementApiService.update(
                context.healthFacilityId,
                context.facilityElement.id,
                payload,
              )
          ).pipe(map(() => void 0)),
        );
      },
      onSuccess: () => {
        this.queryClient.invalidateQueries({
          queryKey: facilityElementKeys.healthFacility(context.healthFacilityId),
        });
        this.dialogRef.close();
        toast.success(`Elemento ${this.resolveManagedText()} correctamente`);
      },
    };
  });

  protected readonly isBusy = computed(
    () => this.manageMutation.isPending() || this.manageMutation.isSuccess(),
  );

  protected readonly facilityElementForm = form(
    this.facilityElementModel,
    (path) => {
      required(path.buildingElement, { message: 'El elemento de construcción es obligatorio' });
      applyWhen(
        path,
        () => this.hasBuildingMaterial(),
        (schema) => {
          required(schema.buildingMaterial, {
            message: 'El material de construcción es obligatorio',
          });
        },
      );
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
        return 'agregado';
      case 'update':
        return 'actualizado';
      default:
        return 'eliminado';
    }
  }
}
