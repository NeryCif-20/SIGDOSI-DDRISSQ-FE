import { Component, computed, inject, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, required } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCheckboxImports } from '@spartan-ng/helm/checkbox';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { BuildingElementApiService } from '../../services/building-element-api-service';
import {
  BuildingElementData,
  ManageBuildingElementContext,
} from '../../types/building-element-types';
import { buildingElementKeys } from '../../queries/building-element-keys';
import { toBuildingElementData } from '../../utils/building-element-util';

const DEFAULT_BUILDING_ELEMENT: BuildingElementData = {
  name: '',
  hasBuildingMaterial: false,
};

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmCheckboxImports,
    HlmFieldImports,
    HlmInputImports,
    HlmSpinnerImports,
    FormRoot,
    FormField,
  ],
  selector: 'sigdosi-building-element-dialog',
  styles: ``,
  templateUrl: './building-element-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class BuildingElementDialog {
  private readonly context = injectBrnDialogContext<ManageBuildingElementContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly buildingElementApiService = inject(BuildingElementApiService);
  private readonly queryClient = inject(QueryClient);

  protected readonly action = this.context.action;

  protected readonly header =
    this.context.action === 'create'
      ? {
          title: 'Agrega un elemento de construcción',
          description: 'Completa los campos del formulario para registrar la información.',
        }
      : {
          title: 'Actualiza el elemento de construcción',
          description: 'Edita los campos del formulario para registrar la información.',
        };

  protected readonly saveMutation = injectMutation(() => ({
    mutationFn: (data: BuildingElementData) => {
      const context = this.context;
      return firstValueFrom(
        context.action === 'create'
          ? this.buildingElementApiService.create(data)
          : this.buildingElementApiService.update(context.buildingElement.id, data),
      );
    },
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: buildingElementKeys.all });
      this.dialogRef.close();
      toast.success(
        `Elemento de construcción ${this.action === 'create' ? 'creado' : 'actualizado'} correctamente`,
      );
    },
  }));

  private readonly buildingElement = computed<BuildingElementData>(() => {
    const context = this.context;
    return context.action === 'create'
      ? { ...DEFAULT_BUILDING_ELEMENT }
      : toBuildingElementData(context.buildingElement);
  });

  private readonly buildingElementModel = linkedSignal(() => this.buildingElement());

  protected readonly buildingElementForm = form(
    this.buildingElementModel,
    (path) => {
      required(path.name, { message: 'El nombre es obligatorio' });
      maxLength(path.name, 50, { message: 'El nombre no debe superar los 50 caracteres' });
    },
    {
      submission: {
        action: async (form) => {
          await this.saveMutation.mutateAsync(form().value());
        },
      },
    },
  );
}
