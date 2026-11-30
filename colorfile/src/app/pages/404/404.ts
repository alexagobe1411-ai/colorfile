import { Component, OnInit } from '@angular/core';
import { TriangleComponent } from '../../components/triangle/triangle.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [TriangleComponent],
  template: `
    <div class="not-found" [style.background]="backgroundColor">
      <app-triangles />
      <div class="message">
        <h1>404</h1>
        <p>Página no encontrada</p>
      </div>
    </div>
  `,
  styleUrl: './404.css',
})
export class NotFoundComponent implements OnInit {
  backgroundColor = '';

  ngOnInit(): void {
    const hue = Math.floor(Math.random() * 360);
    this.backgroundColor = `hsl(${hue}, 80%, 50%)`;
  }
}
