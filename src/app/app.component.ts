import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroComponent } from './components/hero/hero.component';
import { TimelineComponent } from './components/timeline/timeline.component';
import { GalleryComponent } from './components/gallery/gallery.component';

declare var YT: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeroComponent, TimelineComponent, GalleryComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'mont-amine';
  isPlaying = false;
  isReady = false;
  player: any;

  ngOnInit() {
    // Add YouTube IFrame API script completely dynamically
    if (!(window as any)['YT']) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
      (window as any)['onYouTubeIframeAPIReady'] = () => this.initPlayer();
    } else {
      this.initPlayer();
    }
  }

  initPlayer() {
    this.player = new YT.Player('youtube-player', {
      height: '1',
      width: '1',
      videoId: '4csDpJtsBLw', // User Provided: Majida El Roumi - Kalimat
      playerVars: {
        'autoplay': 1, // Enable autoplay
        'controls': 0,
        'playsinline': 1,
        'loop': 1,
        'playlist': '4csDpJtsBLw' // required to loop properly
      },
      events: {
        'onReady': () => {
          this.isReady = true;
          console.log("YouTube Player is ready");
          // Force attempt to play as soon as ready
          try {
            this.player.playVideo();
          } catch(e) {}
        },
        'onError': (event: any) => {
          console.error("YouTube Player Error:", event.data);
          if (event.data === 150 || event.data === 101) {
            alert('This specific YouTube video blocks embedding. Please use the Local MP3 method described in the Walkthrough.');
          }
        },
        'onStateChange': (event: any) => {
          this.isPlaying = event.data === YT.PlayerState.PLAYING;
        }
      }
    });
  }

  toggleAudio() {
    if (!this.isReady || typeof this.player.playVideo !== 'function') {
      alert('The music player is still loading or encountered an error. Please wait a moment.');
      return;
    }
    
    if (this.isPlaying) {
      this.player.pauseVideo();
    } else {
      this.player.playVideo();
    }
  }

  restartAudio() {
    if (!this.isReady || typeof this.player.seekTo !== 'function') return;
    this.player.seekTo(0);
    this.player.playVideo();
  }
}
