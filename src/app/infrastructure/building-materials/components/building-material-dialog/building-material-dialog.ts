import { Component, computed, inject, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, minLength, required } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { injectMutation, QueryClient } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { BuildingMaterialApiService } from '../../services/building-material-api-service';
import {
  BuildingMaterialData,
  ManageBuildingMaterialContext,
} from '../../types/building-material-types';
import { buildingMaterialKeys } from '../../queries/building-material-keys';
import { toBuildingMaterialData } from '../../utils/building-material-util';

const DEFAULT_BUILDING_MATERIAL: BuildingMaterialData = {
  code: '',
  name: '',
};

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmFieldImports,
    HlmInputImports,
    HlmSpinnerImports,
    FormRoot,
    FormField,
  ],
  selector: 'sigdosi-building-material-dialog',
  styles: ``,
  templateUrl: './building-material-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class BuildingMaterialDialog {
  private readonly context = injectBrnDialogContext<ManageBuildingMaterialContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly buildingMaterialApiService = inject(BuildingMaterialApiService);
  private readonly queryClient = inject(QueryClient);

  protected readonly action = this.context.action;

  protected readonly header =
    this.context.action === 'create'
      ? {
          title: 'Agrega un material de construcción',
          description: 'Completa los campos del formulario para registrar la información.',
        }
      : {
          title: 'Actualiza el material de construcción',
          description: 'Edita los campos del formulario para registrar la información.',
        };

  protected readonly saveMutation = injectMutation(() => ({
    mutationFn: (data: BuildingMaterialData) => {
      const context = this.context;
      return firstValueFrom(
        context.action === 'create'
          ? this.buildingMaterialApiService.create(data)
          : this.buildingMaterialApiService.update(context.buildingMaterial.id, data),
      );
    },
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: buildingMaterialKeys.all });
      this.dialogRef.close();
      toast.success(
        `Material de construcción ${this.action === 'create' ? 'creado' : 'actualizado'} correctamente`,
      );
    },
  }));

  private readonly buildingMaterial = computed<BuildingMaterialData>(() => {
    const context = this.context;
    return context.action === 'create'
      ? { ...DEFAULT_BUILDING_MATERIAL }
      : toBuildingMaterialData(context.buildingMaterial);
  });

  private readonly buildingMaterialModel = linkedSignal(() => this.buildingMaterial());

  protected readonly buildingMaterialForm = form(
    this.buildingMaterialModel,
    (path) => {
      required(path.code, { message: 'El código es obligatorio' });
      minLength(path.code, 5, { message: 'El código debe tener al menos 5 caracteres' });
      maxLength(path.code, 10, { message: 'El código no debe superar los 10 caracteres' });
      required(path.name, { message: 'El nombre es obligatorio' });
      maxLength(path.name, 35, { message: 'El nombre no debe superar los 35 caracteres' });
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
