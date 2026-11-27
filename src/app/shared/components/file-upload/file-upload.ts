
import { Component, output, signal } from '@angular/core';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  templateUrl: './file-upload.html',
  styleUrl: './file-upload.css',
})
export class FileUpload {
  readonly files = signal<File[]>([]);
  readonly filesChange = output<File[]>();

  addFiles(event: Event): void {
    const input = event.target as HTMLInputElement;
    const selected = Array.from(input.files ?? []);

    const valid = selected.filter(file =>
      file.size <= 10 * 1024 * 1024 &&
      ['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)
    );

    const merged = [...this.files(), ...valid];

    this.files.set(merged);
    this.filesChange.emit(merged);
    input.value = '';
  }

  removeFile(index: number): void {
    const updated = this.files().filter((_, i) => i !== index);

    this.files.set(updated);
    this.filesChange.emit(updated);
  }

  formatSize(bytes: number): string {
    return bytes < 1024 * 1024
      ? `${Math.round(bytes / 1024)} Ko`
      : `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
  }
}
