import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentService } from '../../core/services/document.service';

@Component({
  selector: 'app-document-viewer',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div *ngIf="docId" class="doc-viewer-shell">
    <div class="doc-toolbar">
      <button (click)="openInNewTab()">Abrir en nueva pestaña</button>
      <button (click)="close()">Cerrar</button>
    </div>
    <iframe [src]="viewerUrl" class="doc-iframe"></iframe>
  </div>
  `,
  styles: [
    `.doc-viewer-shell { position: fixed; inset: 40px; background: white; z-index: 9999; box-shadow: 0 8px 40px rgba(0,0,0,0.2);} 
     .doc-toolbar { display:flex; gap:8px; padding:8px; background:#f4f4f4; border-bottom:1px solid #e0e0e0 }
     .doc-iframe { width:100%; height:calc(100% - 48px); border:0 }
    `
  ]
})
export class DocumentViewerComponent {
  @Input() docId: number | null = null;
  viewerUrl: string | null = null;

  constructor(private docService: DocumentService) {}

  ngOnChanges() {
    this.updateUrl();
  }

  updateUrl() {
    if (this.docId) {
      this.viewerUrl = this.docService.viewUrl(this.docId);
    } else {
      this.viewerUrl = null;
    }
  }

  openInNewTab() {
    if (this.docId) this.docService.openViewer(this.docId, true);
  }

  close() {
    // Remove from DOM by parent controlling docId; here just null it
    this.docId = null;
    this.viewerUrl = null;
  }
}
