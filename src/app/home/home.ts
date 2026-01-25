import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero-section text-center py-5 bg-light">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-8 mx-auto">
            <h1 class="display-4 fw-bold text-primary mb-4">Welcome to FutureRon Labs</h1>
            <p class="lead text-muted mb-4">Innovative tech solutions for the future.</p>
            <p class="mb-4">
              We pioneer cutting-edge technologies, from AI-driven security to scalable cloud architectures.
              Transforming ideas into reality with precision engineering and forward-thinking design.
            </p>
            <div class="d-flex justify-content-center gap-3 flex-wrap">
              <a routerLink="/services" class="btn btn-primary btn-lg px-4 py-2">Explore Services</a>
              <a routerLink="/contact" class="btn btn-outline-primary btn-lg px-4 py-2">Get in Touch</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="features-section py-5">
      <div class="container">
        <div class="row text-center">
          <div class="col-md-4 mb-4">
            <div class="feature-card h-100 p-4 bg-white rounded shadow-sm">
              <i class="bi bi-robot display-4 text-primary mb-3"></i>
              <h5 class="fw-bold">AI & Innovation</h5>
              <p class="text-muted">Leveraging artificial intelligence for smarter solutions.</p>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="feature-card h-100 p-4 bg-white rounded shadow-sm">
              <i class="bi bi-cloud-arrow-up display-4 text-success mb-3"></i>
              <h5 class="fw-bold">Cloud Excellence</h5>
              <p class="text-muted">Scalable cloud architectures for modern enterprises.</p>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="feature-card h-100 p-4 bg-white rounded shadow-sm">
              <i class="bi bi-gear display-4 text-info mb-3"></i>
              <h5 class="fw-bold">Precision Engineering</h5>
              <p class="text-muted">Meticulously crafted solutions with cutting-edge technology.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./home.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home {}