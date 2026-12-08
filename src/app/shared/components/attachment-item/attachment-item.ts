import {
  Component,
  computed,
  DOCUMENT,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { injectFileQueries } from '../../queries/inject-file-queries';
import { injectMutation, injectQuery, QueryClient } from '@tanstack/angular-query';
import { formatFileSize, getFileExtensionLabel, isImage } from '../../utils/file-util';
import { FileOptions } from '../../types/file-types';
import { HlmAttachmentImports } from '@spartan-ng/helm/attachment';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideDownload, lucideFile, lucideRefreshCw, lucideX } from '@ng-icons/lucide';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';

interface Metadata {
  name?: string;
  mimeType?: string;
  size?: number;
  url?: string;
}

const DEFAULT_FILE_OPTIONS: FileOptions = {
  disposition: 'ATTACHMENT',
};

@Component({
  imports: [HlmAttachmentImports, HlmSpinnerImports, HlmSkeletonImports, NgIcon],
  selector: 'sigdosi-attachment-item',
  styles: ``,
  templateUrl: './attachment-item.html',
  providers: [provideIcons({ lucideFile, lucideDownload, lucideX, lucideRefreshCw })],
})
export class AttachmentItem {
  public readonly source = input.required<File | string>();
  public readonly removable = input(true);
  public readonly orientation = input<'vertical' | 'horizontal'>('horizontal');

  public readonly removed = output<File | string>();

  private readonly document = inject(DOCUMENT);
  private readonly queryClient = inject(QueryClient);
  private readonly fileQueries = injectFileQueries();

  private readonly file = computed(() => {
    const source = this.source();
    return source instanceof File ? source : undefined;
  });

  private readonly path = computed(() => {
    const source = this.source();
    return typeof source === 'string' ? source : undefined;
  });

  protected readonly accessQuery = injectQuery(() => {
    const source = this.source();
    return this.fileQueries.access(source instanceof File ? undefined : source);
  });

  private readonly downloadMutation = injectMutation(() => ({
    mutationFn: (path: string) =>
      this.queryClient.query(this.fileQueries.access(path, DEFAULT_FILE_OPTIONS)),
    onSuccess: (response) => {
      const anchorElement = this.document.createElement('a');
      anchorElement.href = response.url;
      anchorElement.target = '_blank';
      anchorElement.rel = 'noopener noreferrer';
      anchorElement.hidden = true;
      this.document.body.appendChild(anchorElement);
      anchorElement.click();
      anchorElement.remove();
    },
  }));

  private readonly objectUrl = signal<string | undefined>(undefined);

  private readonly metadata = computed<Metadata>(() => {
    const file = this.file();
    if (file) {
      return {
        name: file.name,
        mimeType: file.type,
        size: file.size,
      };
    }
    const data = this.accessQuery.data();
    return {
      name: data?.filename,
      mimeType: data?.contentType,
      size: data?.contentLength,
      url: data?.url,
    };
  });

  protected readonly title = computed(() => this.metadata().name);

  protected readonly description = computed(() => {
    const { mimeType, size } = this.metadata();
    return `${getFileExtensionLabel(mimeType)} · ${formatFileSize(size)}`;
  });

  protected readonly previewUrl = computed(() => {
    const metadata = this.metadata();
    if (!isImage(metadata.mimeType)) {
      return;
    }
    return this.file() ? this.objectUrl() : metadata.url;
  });

  protected readonly canDownload = computed(() => !!this.path());
  protected readonly hasError = computed(() => this.accessQuery.isError());
  protected readonly isDownloading = computed(() => this.downloadMutation.isPending());

  constructor() {
    effect((onCleanup) => {
      const file = this.file();
      if (!file || !isImage(file.type)) {
        this.objectUrl.set(undefined);
        return;
      }
      const url = URL.createObjectURL(file);
      this.objectUrl.set(url);
      onCleanup(() => URL.revokeObjectURL(url));
    });
  }

  protected download() {
    const path = this.path();
    if (!path || this.downloadMutation.isPending()) {
      return;
    }
    this.downloadMutation.mutate(path);
  }

  protected remove() {
    if (!this.removable()) {
      return;
    }
    this.removed.emit(this.source());
  }

  protected retry() {
    if (!this.hasError()) {
      return;
    }
    this.accessQuery.refetch();
  }
}
