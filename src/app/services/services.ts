import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  template: `
    <section class="py-5 bg-light">
      <div class="container">
        <div class="row mb-5">
          <div class="col-lg-8 mx-auto text-center">
            <h2 class="display-5 fw-bold text-primary mb-3">Our Services</h2>
            <p class="lead text-muted">Cutting-edge solutions for tomorrow's challenges</p>
          </div>
        </div>
        <div class="row g-4">
          <div class="col-lg-4 col-md-6">
            <div class="card h-100 border-0 shadow-sm hover-lift">
              <div class="card-body text-center p-4">
                <div class="service-icon mb-3">
                  <i class="bi bi-brain display-4 text-primary"></i>
                </div>
                <h5 class="card-title fw-bold">AI-Powered Security</h5>
                <p class="card-text text-muted">Advanced security systems enhanced by artificial intelligence for proactive threat detection.</p>
              </div>
            </div>
          </div>
          <div class="col-lg-4 col-md-6">
            <div class="card h-100 border-0 shadow-sm hover-lift">
              <div class="card-body text-center p-4">
                <div class="service-icon mb-3">
                  <i class="bi bi-cloud-lightning display-4 text-success"></i>
                </div>
                <h5 class="card-title fw-bold">Cloud Innovation</h5>
                <p class="card-text text-muted">Next-generation cloud architectures leveraging serverless computing and edge technologies.</p>
              </div>
            </div>
          </div>
          <div class="col-lg-4 col-md-6">
            <div class="card h-100 border-0 shadow-sm hover-lift">
              <div class="card-body text-center p-4">
                <div class="service-icon mb-3">
                  <i class="bi bi-lightbulb display-4 text-info"></i>
                </div>
                <h5 class="card-title fw-bold">R&D Consulting</h5>
                <p class="card-text text-muted">Research and development guidance for emerging technologies and innovative product development.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./services.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Services {

}
