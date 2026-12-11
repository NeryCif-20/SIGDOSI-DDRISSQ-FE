import { Component, computed, inject, linkedSignal } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  max,
  maxLength,
  min,
  pattern,
  required,
} from '@angular/forms/signals';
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
import { injectRissQueries } from '../../../riss/queries/inject-riss-queries';
import { communityKeys } from '../../queries/community-keys';
import { CommunityApiService } from '../../services/community-api-service';
import { CommunityData, ManageCommunityContext } from '../../types/community-types';
import { toCommunityData } from '../../utils/community-util';
import { NumberInput } from '../../../../shared/components/number-input/number-input';
import { HlmScrollAreaImports } from '@spartan-ng/helm/scroll-area';
import { NgScrollbarModule } from 'ngx-scrollbar';

const DEFAULT_COMMUNITY: CommunityData = {
  name: '',
  riss: '',
  territory: 1,
  sector: '',
  population: 0,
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
    NumberInput,
    NgScrollbarModule,
    HlmScrollAreaImports,
  ],
  selector: 'sigdosi-community-dialog',
  styles: ``,
  templateUrl: './community-dialog.html',
  host: {
    class: 'flex flex-col gap-4',
  },
})
export class CommunityDialog {
  private readonly context = injectBrnDialogContext<ManageCommunityContext>();
  private readonly dialogRef = inject(BrnDialogRef);
  private readonly communityApiService = inject(CommunityApiService);
  private readonly rissQueries = injectRissQueries();
  private readonly queryClient = inject(QueryClient);

  protected readonly action = this.context.action;

  protected readonly header =
    this.context.action === 'create'
      ? {
          title: 'Agrega una comunidad',
          description: 'Completa los campos del formulario para registrar la información.',
        }
      : {
          title: 'Actualiza la comunidad',
          description: 'Edita los campos del formulario para actualizar la información.',
        };

  protected readonly rissQuery = injectQuery(() => this.rissQueries.lists());

  protected readonly rissOptions = computed(() =>
    (this.rissQuery.data()?.content ?? []).map(({ id: value, name: label }) => ({ value, label })),
  );

  protected readonly getRissLabel = (value: string) =>
    this.rissOptions().find((riss) => riss.value === value)?.label ?? '';

  protected readonly saveMutation = injectMutation(() => ({
    mutationFn: (data: CommunityData) => {
      const context = this.context;
      return firstValueFrom(
        context.action === 'create'
          ? this.communityApiService.create(data)
          : this.communityApiService.update(context.community.id, data),
      );
    },
    onSuccess: () => {
      this.queryClient.invalidateQueries({ queryKey: communityKeys.all });
      this.dialogRef.close();
      toast.success(
        `Comunidad ${this.action === 'create' ? 'creada' : 'actualizada'} correctamente`,
      );
    },
  }));

  private readonly community = computed(() => {
    const context = this.context;
    return context.action === 'create'
      ? { ...DEFAULT_COMMUNITY }
      : toCommunityData(context.community);
  });

  private readonly communityModel = linkedSignal(() => this.community());

  protected readonly communityForm = form(
    this.communityModel,
    (path) => {
      required(path.riss, { message: 'La RISS es obligatoria' });
      required(path.name, { message: 'El nombre es obligatorio' });
      maxLength(path.name, 50, { message: 'El nombre no debe superar los 50 caracteres' });
      required(path.territory, { message: 'El territorio es obligatorio' });
      min(path.territory, 1, {
        message: 'El territorio debe ser un número mayor a 0',
      });
      max(path.territory, 25, { message: 'El territorio debe ser un número menor o igual a 25' });
      required(path.sector, { message: 'El sector es obligatorio' });
      maxLength(path.sector, 1, { message: 'El sector debe ser una sola letra' });
      pattern(path.sector, /^[A-Za-z]$/, { message: 'El sector debe ser una sola letra' });
      required(path.population, { message: 'La población es obligatoria' });
      min(path.population, 0, {
        message: 'La población debe ser un número entero positivo',
      });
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
