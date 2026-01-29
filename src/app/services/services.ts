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
          <div class="col-lg-6 col-md-6">
            <div class="service-card h-100 p-5 bg-white rounded border-start border-primary border-5 hover-lift">
              <div class="service-icon mb-4">
                <i class="bi bi-brain display-4 text-primary"></i>
              </div>
              <h5 class="card-title fw-bold text-primary mb-3">AI-Powered Security</h5>
              <p class="card-text text-muted mb-3">Advanced security systems enhanced by artificial intelligence for proactive threat detection.</p>
              <small class="text-muted d-block mb-3">Key Benefits:</small>
              <ul class="list-unstyled mb-4 small">
                <li><i class="bi bi-check text-success me-2"></i>Real-time threat detection</li>
                <li><i class="bi bi-check text-success me-2"></i>AI-driven anomaly detection</li>
                <li><i class="bi bi-check text-success me-2"></i>Automated response systems</li>
              </ul>
              <a href="#" class="text-primary text-decoration-none fw-semibold">Read more <i class="bi bi-arrow-right ms-2"></i></a>
            </div>
          </div>
          <div class="col-lg-6 col-md-6">
            <div class="service-card h-100 p-5 bg-white rounded border-start border-success border-5 hover-lift">
              <div class="service-icon mb-4">
                <i class="bi bi-cloud-lightning display-4 text-success"></i>
              </div>
              <h5 class="card-title fw-bold text-success mb-3">Cloud Innovation</h5>
              <p class="card-text text-muted mb-3">Next-generation cloud architectures leveraging serverless computing and edge technologies.</p>
              <small class="text-muted d-block mb-3">Key Benefits:</small>
              <ul class="list-unstyled mb-4 small">
                <li><i class="bi bi-check text-success me-2"></i>Scalable infrastructure</li>
                <li><i class="bi bi-check text-success me-2"></i>Cost optimization</li>
                <li><i class="bi bi-check text-success me-2"></i>Global deployment support</li>
              </ul>
              <a href="#" class="text-success text-decoration-none fw-semibold">Read more <i class="bi bi-arrow-right ms-2"></i></a>
            </div>
          </div>
          <div class="col-lg-6 col-md-6">
            <div class="service-card h-100 p-5 bg-white rounded border-start border-info border-5 hover-lift">
              <div class="service-icon mb-4">
                <i class="bi bi-lightbulb display-4 text-info"></i>
              </div>
              <h5 class="card-title fw-bold text-info mb-3">R&D Consulting</h5>
              <p class="card-text text-muted mb-3">Strategic guidance for innovative product development and emerging technology evaluation.</p>
              <small class="text-muted d-block mb-3">Key Benefits:</small>
              <ul class="list-unstyled mb-4 small">
                <li><i class="bi bi-check text-success me-2"></i>Innovation strategy</li>
                <li><i class="bi bi-check text-success me-2"></i>Technology roadmap</li>
                <li><i class="bi bi-check text-success me-2"></i>Market validation</li>
              </ul>
              <a href="#" class="text-info text-decoration-none fw-semibold">Read more <i class="bi bi-arrow-right ms-2"></i></a>
            </div>
          </div>
          <div class="col-lg-6 col-md-6">
            <div class="service-card h-100 p-5 bg-white rounded border-start border-warning border-5 hover-lift">
              <div class="service-icon mb-4">
                <i class="bi bi-shield-check display-4 text-warning"></i>
              </div>
              <h5 class="card-title fw-bold text-warning mb-3">Digital Transformation</h5>
              <p class="card-text text-muted mb-3">End-to-end digital transformation strategies with measurable business outcomes.</p>
              <small class="text-muted d-block mb-3">Key Benefits:</small>
              <ul class="list-unstyled mb-4 small">
                <li><i class="bi bi-check text-success me-2"></i>Process optimization</li>
                <li><i class="bi bi-check text-success me-2"></i>Legacy modernization</li>
                <li><i class="bi bi-check text-success me-2"></i>Change management</li>
              </ul>
              <a href="#" class="text-warning text-decoration-none fw-semibold">Read more <i class="bi bi-arrow-right ms-2"></i></a>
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
