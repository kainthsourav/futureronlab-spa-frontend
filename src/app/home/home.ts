import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="hero-section text-center py-5 bg-light">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-8 mx-auto">
            <h1 class="display-3 fw-bold text-primary mb-4">FutureRon Labs</h1>
            <p class="lead text-muted mb-4">We help you identify and solve the challenges that stand in the way of your growth and progress.</p>
            <p class="mb-4 hero-description">
              Pioneering cutting-edge technologies in AI, cloud computing, and emerging solutions.
              Our research-driven approach delivers transformative business outcomes.
            </p>
            <div class="d-flex justify-content-center gap-3 flex-wrap">
              <a routerLink="/services" class="btn btn-primary btn-lg px-5 py-2">Explore Services</a>
              <a routerLink="/contact" class="btn btn-outline-primary btn-lg px-5 py-2">Get in Touch</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics Section -->
    <section class="stats-section py-5">
      <div class="container">
        <div class="row text-center">
          <div class="col-md-3 col-sm-6 mb-4">
            <h3 class="display-5 fw-bold text-primary mb-2">15+</h3>
            <p class="text-muted">Research Projects</p>
          </div>
          <div class="col-md-3 col-sm-6 mb-4">
            <h3 class="display-5 fw-bold text-success mb-2">25+</h3>
            <p class="text-muted">Patents Filed</p>
          </div>
          <div class="col-md-3 col-sm-6 mb-4">
            <h3 class="display-5 fw-bold text-info mb-2">100+</h3>
            <p class="text-muted">Enterprise Clients</p>
          </div>
          <div class="col-md-3 col-sm-6 mb-4">
            <h3 class="display-5 fw-bold text-warning mb-2">500+</h3>
            <p class="text-muted">Experts & Specialists</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="why-choose-us py-5 bg-light">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-4 mb-lg-0">
            <h2 class="display-5 fw-bold text-primary mb-4">Why Choose FutureRon Labs</h2>
            <ul class="list-unstyled">
              <li class="mb-4">
                <div class="d-flex">
                  <div class="me-3">
                    <i class="bi bi-check-circle-fill text-success display-6"></i>
                  </div>
                  <div>
                    <h6 class="fw-bold mb-2">Research-Driven Approach</h6>
                    <p class="text-muted">Our strategies are grounded in rigorous research and industry best practices.</p>
                  </div>
                </div>
              </li>
              <li class="mb-4">
                <div class="d-flex">
                  <div class="me-3">
                    <i class="bi bi-check-circle-fill text-success display-6"></i>
                  </div>
                  <div>
                    <h6 class="fw-bold mb-2">Expert Team</h6>
                    <p class="text-muted">500+ specialized professionals with deep industry expertise.</p>
                  </div>
                </div>
              </li>
              <li class="mb-4">
                <div class="d-flex">
                  <div class="me-3">
                    <i class="bi bi-check-circle-fill text-success display-6"></i>
                  </div>
                  <div>
                    <h6 class="fw-bold mb-2">Proven Track Record</h6>
                    <p class="text-muted">100+ enterprise clients trust us for transformational outcomes.</p>
                  </div>
                </div>
              </li>
              <li class="mb-4">
                <div class="d-flex">
                  <div class="me-3">
                    <i class="bi bi-check-circle-fill text-success display-6"></i>
                  </div>
                  <div>
                    <h6 class="fw-bold mb-2">Innovation Focus</h6>
                    <p class="text-muted">25+ patents showcasing commitment to cutting-edge development.</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div class="col-lg-6">
            <div class="why-choose-image text-center">
              <i class="bi bi-star-fill display-1 text-primary opacity-25"></i>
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