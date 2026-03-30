import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import heic2any from 'heic2any';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent implements OnInit {

  photos = [
    { url: 'pictures/IMG_0318.HEIC', title: 'That funny face we made' },
    { url: 'pictures/IMG_0425.HEIC', title: 'The cooking disaster' },
    { url: 'pictures/IMG_4565.HEIC', title: 'Lost in the city' },
    { url: 'pictures/IMG_6150.HEIC', title: 'Game night shenanigans' },
    { url: 'pictures/IMG_6894.HEIC', title: 'Matching outfits by accident' },
    { url: 'pictures/IMG_7053.HEIC', title: 'Best day ever' }
  ];

  constructor() { }

  async ngOnInit() {
    for (let i = 0; i < this.photos.length; i++) {
      const url = this.photos[i].url;
      if (url.toLowerCase().endsWith('.heic')) {
        try {
          const res = await fetch(url);
          if (res.ok) {
            const blob = await res.blob();
            const jpg = await heic2any({ blob, toType: 'image/jpeg' });
            this.photos[i].url = URL.createObjectURL(Array.isArray(jpg) ? jpg[0] : jpg);
          }
        } catch (e) {
          console.error('Failed to convert HEIC:', e);
        }
      }
    }
  }

}
