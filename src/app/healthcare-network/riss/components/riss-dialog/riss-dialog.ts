import { Component, computed, inject, linkedSignal } from '@angular/core';
import { form, FormField, FormRoot, maxLength, required } from '@angular/forms/signals';
import { BrnDialogRef, injectBrnDialogContext } from '@spartan-ng/brain/dialog';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmComboboxImports } from '@spartan-ng/helm/combobox';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { injectMutation, injectQuery, QueryClient } from '@tanstack/angular-query';
import { firstValueFrom } from 'rxjs';
import { injectDmsQueries } from '../../../dms/queries/inject-dms-queries';
import { RissApiService } from '../../services/riss-api-service';
import { ManageRissContext, RissData } from '../../types/riss-types';
import { rissKeys } from '../../queries/riss-keys';
import { toRissData } from '../../utils/riss-util';

const DEFAULT_RISS: RissData = {
  dms: '',
  name: '',
};

@Component({
  imports: [
    HlmDialogImports,
    HlmButtonImports,
    HlmComboboxImports,
    HlmFieldImports,
    HlmInputImports,
    HlmSpinnerImports,
    FormRoot,
    FormField,
  ],
  selector: 'sigdosi-riss-dialog',
  styles: ``,
  templateUrl: './riss-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class RissDialog {
  private readonly context = injectBrnDialogContext<ManageRissContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly rissApiService = inject(RissApiService);
  private readonly dmsQueries = injectDmsQueries();
  private readonly queryClient = inject(QueryClient);

  protected readonly action = this.context.action;

  protected readonly header =
    this.context.action === 'create'
      ? {
          title: 'Agrega una RISS',
          description: 'Completa los campos del formulario para registrar la información.',
        }
      : {
          title: 'Actualiza la RISS',
          description: 'Edita los campos del formulario para registrar la información.',
        };

  protected readonly dmsQuery = injectQuery(() => this.dmsQueries.lists());

  protected readonly dmsOptions = computed(() =>
    (this.dmsQuery.data()?.content ?? []).map(({ id: value, name: label }) => ({ value, label })),
  );

  protected readonly getDmsLabel = (value: string) =>
    this.dmsOptions().find((dms) => dms.value === value)?.label ?? '';

  protected readonly saveMutation = injectMutation(() => ({
    mutationFn: (data: RissData) => {
      const context = this.context;
      return firstValueFrom(
        context.action === 'create'
          ? this.rissApiService.create(data)
          : this.rissApiService.update(context.riss.id, data),
      );
    },
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: rissKeys.all });
      this.dialogRef.close();
      toast.success(`RISS ${this.action === 'create' ? 'creada' : 'actualizada'} correctamente`);
    },
  }));

  private readonly riss = computed(() => {
    const context = this.context;
    return context.action === 'create' ? { ...DEFAULT_RISS } : toRissData(context.riss);
  });

  private readonly rissModel = linkedSignal(() => this.riss());

  protected readonly rissForm = form(
    this.rissModel,
    (path) => {
      required(path.dms, { message: 'La DMS es obligatoria' });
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
