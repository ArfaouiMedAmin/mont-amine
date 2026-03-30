import { Pipe, PipeTransform } from '@angular/core';
import heic2any from 'heic2any';

@Pipe({
  name: 'heicUrl',
  standalone: true
})
export class HeicUrlPipe implements PipeTransform {
  private cache = new Map<string, string>();

  async transform(url: string, fallback: string = ''): Promise<string> {
    if (!url) return '';
    
    // If we've already converted this, return the cached blob URL instantly
    if (this.cache.has(url)) {
      return this.cache.get(url)!;
    }
    
    // Pass JPG and PNG right through without overhead
    if (!url.toLowerCase().endsWith('.heic')) return url;
    
    try {
      const response = await fetch(url);
      if (!response.ok) return fallback || url;
      
      const blob = await response.blob();
      const convertResult = await heic2any({ blob, toType: 'image/jpeg' });
      const convertedBlob = Array.isArray(convertResult) ? convertResult[0] : convertResult;
      
      const objectUrl = URL.createObjectURL(convertedBlob);
      this.cache.set(url, objectUrl);
      
      return objectUrl;
    } catch (e) {
      console.error('HEIC conversion failed for', url, e);
      return fallback || url; // Better to gracefully try standard src if it fails
    }
  }
}
