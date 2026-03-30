import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import heic2any from 'heic2any';

@Component({
  selector: 'app-memory-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './memory-card.component.html',
  styleUrl: './memory-card.component.scss'
})
export class MemoryCardComponent implements OnChanges {
  @Input() memory!: any;
  resolvedImage: string = '';

  async ngOnChanges() {
    if (!this.memory || !this.memory.image) return;
    const url = 'pictures/' + this.memory.image;
    this.resolvedImage = url;
    
    if (url.toLowerCase().endsWith('.heic')) {
      try {
        const res = await fetch(url);
        if (res.ok) {
          const blob = await res.blob();
          const jpg = await heic2any({ blob, toType: 'image/jpeg' });
          this.resolvedImage = URL.createObjectURL(Array.isArray(jpg) ? jpg[0] : jpg);
        }
      } catch (e) {
        console.error('Failed to convert Memory Card HEIC:', e);
      }
    }
  }
}
