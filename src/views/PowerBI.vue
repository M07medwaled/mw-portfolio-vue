<template>
  <div class="position-relative">
    <GoldGlow />

    <!-- Hero -->
    <section class="d-flex flex-column align-items-center justify-content-center text-center px-3 px-md-5" style="min-height: 90vh; padding-top: 6rem">
      <span class="eyebrow mb-3">Power BI &amp; Data Analysis</span>
      <h1 class="font-display fw-medium" style="color: var(--ivory); font-size: clamp(2rem, 5vw, 3.5rem); max-width: 750px; line-height: 1.15">
        Turning raw data into <span class="gold-text">clear decisions</span>
      </h1>
      <p class="small text-muted-gold mt-3" style="max-width: 560px; line-height: 1.7">
        I clean, model, and visualize data to build dashboards that help teams
        understand what's happening — and what to do next.
      </p>
      <div class="d-flex flex-wrap justify-content-center gap-3 mt-4">
        <a href="#projects" class="btn-gold">View Dashboards</a>
        <a href="#contact" class="btn-outline-gold">Get In Touch</a>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="section-pad">
      <SectionHeading eyebrow="Who I Am" title="About" />
      <div class="text-center" style="max-width: 700px; margin: 0 auto">
        <p v-reveal class="text-muted-gold" style="line-height: 1.8">
          Alongside front-end development, I work as a data analyst, focused on
          Power BI dashboards, data cleaning, and DAX-driven reporting. I enjoy
          taking messy, inconsistent datasets and shaping them into models that
          tell a clear, honest story.
        </p>
        <p v-reveal class="text-muted-gold mt-3" style="line-height: 1.8">
          My approach pairs technical rigor — SQL, Excel, and solid data modeling —
          with the same design sensibility I bring to front-end work, so every
          dashboard is as easy to read as it is accurate.
        </p>
      </div>
    </section>

    <!-- Skills -->
    <section class="section-pad bg-secondary-section">
      <SectionHeading eyebrow="Technical Proficiency" title="Power BI Skills" />
      <div class="row g-4" style="max-width: 800px; margin: 0 auto">
        <div class="col-12 col-sm-6" v-for="skill in skills" :key="skill.name">
          <SkillBar :name="skill.name" :level="skill.level" :percent="skill.percent" />
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="section-pad">
      <SectionHeading eyebrow="What I Offer" title="Services" />
      <div class="row g-4" style="max-width: 1100px; margin: 0 auto">
        <div class="col-12 col-sm-6 col-lg-3" v-for="service in services" :key="service.title">
          <div v-reveal class="card-luxury h-100 p-4">
            <div class="path-icon mb-3" style="width: 48px; height: 48px; font-size: 1.2rem">
              <i class="bi" :class="service.icon"></i>
            </div>
            <h3 class="font-display fw-medium" style="color: var(--ivory); font-size: 1.1rem">
              {{ service.title }}
            </h3>
            <p class="small text-muted-gold mt-2" style="line-height: 1.6">{{ service.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Dashboards / Projects -->
    <section id="projects" class="section-pad bg-secondary-section">
      <SectionHeading eyebrow="Dashboard Gallery" title="Dashboards & Projects" />
      <div class="row g-4" style="max-width: 1000px; margin: 0 auto">
        <div class="col-12 col-md-6" v-for="project in projects" :key="project.title">
          <ProjectCard :project="project" />
        </div>
      </div>
    </section>

    <!-- Case Studies -->
    <section class="section-pad">
      <SectionHeading eyebrow="Deep Dives" title="Case Studies" />
      <div style="max-width: 950px; margin: 0 auto">
        <div v-reveal class="card-luxury p-4 p-md-5 mb-4" v-for="cs in caseStudies" :key="cs.title">
          <h3 class="font-display fw-medium" style="color: var(--ivory); font-size: 1.6rem">{{ cs.title }}</h3>

          <div class="row g-4 mt-1">
            <div class="col-12 col-md-6">
              <span class="eyebrow">Business Problem</span>
              <p class="small text-muted-gold mt-2" style="line-height: 1.7">{{ cs.businessProblem }}</p>
            </div>
            <div class="col-12 col-md-6">
              <span class="eyebrow">Data Cleaning</span>
              <p class="small text-muted-gold mt-2" style="line-height: 1.7">{{ cs.dataCleaning }}</p>
            </div>
          </div>

          <div class="mt-3">
            <span class="eyebrow">Key KPIs</span>
            <div class="d-flex flex-wrap gap-2 mt-2">
              <span v-for="kpi in cs.kpis" :key="kpi" class="tech-badge">{{ kpi }}</span>
            </div>
          </div>

          <div class="mt-4 pt-3" style="border-top: 1px solid rgba(255,255,255,0.05)">
            <span class="eyebrow">Insights</span>
            <p class="small text-muted-gold mt-2" style="line-height: 1.7">{{ cs.insights }}</p>
          </div>

          <div class="d-flex flex-wrap gap-2 mt-3">
            <span v-for="tool in cs.tools" :key="tool" class="small text-uppercase text-muted-gold">#{{ tool }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Certificates -->
    <section class="section-pad bg-secondary-section">
      <SectionHeading eyebrow="Recognition" title="Certificates" />
      <div style="max-width: 700px; margin: 0 auto">
        <div
          v-reveal
          class="card-luxury p-4 d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"
          v-for="cert in certificates"
          :key="cert.title"
        >
          <div>
            <h3 class="font-display" style="color: var(--ivory); font-size: 1.1rem">{{ cert.title }}</h3>
            <p class="small text-muted-gold mb-0">{{ cert.issuer }}</p>
          </div>
          <span class="small text-uppercase text-gold" style="opacity: 0.8">{{ cert.period }}</span>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="section-pad">
      <SectionHeading eyebrow="Let's Connect" title="Contact" />
      <div class="d-flex flex-column align-items-center gap-4" style="max-width: 600px; margin: 0 auto">
        <p v-reveal class="text-center small text-muted-gold" style="line-height: 1.7">
          Looking for clearer reporting or a data-driven decision partner? Let's talk.
        </p>
        <div v-reveal class="d-flex flex-wrap justify-content-center gap-3">
          <a href="mailto:mohamedwaledsa@gmail.com" class="btn-outline-gold">
            <i class="bi bi-envelope"></i> mohamedwaledsa@gmail.com
          </a>
          <a href="#" class="btn-outline-gold"><i class="bi bi-linkedin"></i> LinkedIn</a>
          <a href="#" class="btn-outline-gold"><i class="bi bi-github"></i> GitHub</a>
        </div>
        <a v-reveal href="#" class="btn-gold"><i class="bi bi-download"></i> Download CV</a>
      </div>
    </section>
  </div>
</template>

<script>
import GoldGlow from '../components/GoldGlow.vue'
import SectionHeading from '../components/SectionHeading.vue'
import SkillBar from '../components/SkillBar.vue'
import ProjectCard from '../components/ProjectCard.vue'
import {
  powerbiSkills,
  powerbiServices,
  powerbiCertificates,
  powerbiCaseStudies,
  powerbiProjects,
} from '../data/powerbiData'

export default {
  name: 'PowerBIView',
  components: { GoldGlow, SectionHeading, SkillBar, ProjectCard },
  data() {
    return {
      skills: powerbiSkills,
      services: powerbiServices,
      certificates: powerbiCertificates,
      caseStudies: powerbiCaseStudies,
      projects: powerbiProjects,
    }
  },
}
</script>
