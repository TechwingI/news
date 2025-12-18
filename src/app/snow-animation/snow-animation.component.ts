import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-snow-animation',
  templateUrl: './snow-animation.component.html',
  styleUrls: ['./snow-animation.component.css']
})
export class SnowAnimationComponent implements OnInit {
  ngOnInit() {
    this.createSnowflakes();
  }

  createSnowflakes() {
    const snowContainer = document.querySelector('.snow');
    const snowflakeSymbols = ['❄', '❅', '❆', '*'];

    setInterval(() => {
      const snowflake = document.createElement('div');
      snowflake.className = 'snowflake';
      snowflake.innerHTML = snowflakeSymbols[Math.floor(Math.random() * snowflakeSymbols.length)];
      snowflake.style.left = Math.random() * 100 + '%';
      snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
      snowflake.style.opacity = Math.random().toString();
      snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
      snowContainer?.appendChild(snowflake);

      setTimeout(() => {
        snowflake.remove();
      }, 5000);
    }, 300);
  }
}
