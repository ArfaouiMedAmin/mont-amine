import { Component, OnInit } from '@angular/core';
import { MemoryCardComponent } from '../memory-card/memory-card.component';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [MemoryCardComponent],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss'
})
export class TimelineComponent implements OnInit {

  memories = [
    {
      id: 1,
      date: 'The Beginning',
      title: 'When Our Paths Crossed',
      description: 'The very first time we met. A moment written in the stars that would change our lives forever.',
      image: 'IMG_7283.HEIC',
      align: 'left'
    },
    {
      id: 2,
      date: 'The Spark',
      title: 'Our First True Connection',
      description: 'That beautiful day we realized this was something special. The laughter, the late night talks, the feeling of home.',
      image: 'IMG_8654.HEIC',
      align: 'right'
    },
    {
      id: 3,
      date: 'The Journey',
      title: 'Growing Together',
      description: 'Through every high and low, we grew stronger. Every adventure made the bond unbreakable.',
      image: 'IMG_9612.HEIC',
      align: 'left'
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
