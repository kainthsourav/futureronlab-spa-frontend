import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section class="py-5">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-4 mb-lg-0">
            <div class="about-image text-center">
              <i class="bi bi-code-slash display-1 text-primary"></i>
            </div>
          </div>
          <div class="col-lg-6">
            <h2 class="display-5 fw-bold text-primary mb-4">About FutureRon Labs</h2>
            <p class="lead text-muted mb-4">
              FutureRon Labs is a pioneering technology research and development company
              focused on creating innovative solutions for tomorrow's challenges.
            </p>
            <p class="mb-4">
              Founded by visionary engineers, we specialize in AI, cloud computing, and emerging technologies.
              Our mission is to bridge the gap between cutting-edge research and practical applications,
              delivering solutions that redefine what's possible.
            </p>
            <div class="row g-3">
              <div class="col-sm-6">
                <div class="stat-card p-3 bg-light rounded">
                  <h4 class="fw-bold text-primary mb-1">15+</h4>
                  <p class="small text-muted mb-0">Research Projects</p>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="stat-card p-3 bg-light rounded">
                  <h4 class="fw-bold text-success mb-1">25+</h4>
                  <p class="small text-muted mb-0">Patents Filed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./about.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class About {

}