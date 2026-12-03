
<template>
  <div class="position-relative">
    <GoldGlow />

    <!-- Hero -->
    <section
      class="d-flex flex-column align-items-center justify-content-center text-center px-3 px-md-5"
      style="min-height: 90vh; padding-top: 6rem"
    >
      <span class="eyebrow mb-3">Front-End Development</span>

      <h1
        class="font-display fw-medium"
        style="color: var(--ivory); font-size: clamp(2rem, 5vw, 3.5rem); max-width: 750px; line-height: 1.15"
      >
        Interfaces built with <span class="gold-text">precision</span> and intent
      </h1>

      <p class="small text-muted-gold mt-3" style="max-width: 560px; line-height: 1.7">
        I design and build responsive, high-performance web applications —
        from component architecture to the smallest micro-interaction.
      </p>

      <div class="d-flex flex-wrap justify-content-center gap-3 mt-4">
        <a href="#projects" class="btn-gold">View Projects</a>
        <a href="#contact" class="btn-outline-gold">Get In Touch</a>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="section-pad">
      <SectionHeading eyebrow="Who I Am" title="About Me" />

      <div
        class="row g-5 align-items-center justify-content-center"
        style="max-width: 1000px; margin: 0 auto"
      >
        <div class="col-12 col-md-5">
          <div
            v-reveal
            class="card-luxury overflow-hidden"
            style="border-radius: 1.5rem;"
          >
            <img
              src="/images/profile.jpeg"
              alt="Mohamed Waled"
              class="w-100 h-100 object-fit-cover"
              style="aspect-ratio: 1/1;"
            />
          </div>
        </div>

        <div class="col-12 col-md-7">
          <p v-reveal class="text-muted-gold" style="line-height: 1.8">
            I'm a motivated front-end developer studying Computer Science and
            Artificial Intelligence, with hands-on experience building responsive,
            user-friendly web applications using HTML5, CSS3, JavaScript, Vue.js,
            Bootstrap, and Tailwind CSS.
          </p>

          <p v-reveal class="text-muted-gold mt-3" style="line-height: 1.8">
            I completed ITI Summer Training in Front-End Web Development, and have
            developed multiple academic and personal projects involving REST APIs,
            Vue Router, and state management — always with a focus on clean,
            scalable, and high-performance code.
          </p>

          <div v-reveal class="d-flex align-items-center gap-2 text-muted-gold small mt-4">
            <i class="bi bi-geo-alt text-gold"></i>
            Damietta, Egypt
          </div>
        </div>
      </div>
    </section>

    <!-- Skills -->
    <section class="section-pad bg-secondary-section">
      <SectionHeading eyebrow="Technical Proficiency" title="Skills" />

      <div class="row g-4" style="max-width: 800px; margin: 0 auto">
        <div
          class="col-12 col-sm-6"
          v-for="skill in skills"
          :key="skill.name"
        >
          <SkillBar
            :name="skill.name"
            :level="skill.level"
            :percent="skill.percent"
          />
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="section-pad">
      <SectionHeading eyebrow="What I Offer" title="Services" />

      <div class="row g-4" style="max-width: 1100px; margin: 0 auto">
        <div
          class="col-12 col-sm-6 col-lg-3"
          v-for="service in services"
          :key="service.title"
        >
          <div v-reveal class="card-luxury h-100 p-4">
            <div
              class="path-icon mb-3"
              style="width: 48px; height: 48px; font-size: 1.2rem"
            >
              <i class="bi" :class="service.icon"></i>
            </div>

            <h3
              class="font-display fw-medium"
              style="color: var(--ivory); font-size: 1.1rem"
            >
              {{ service.title }}
            </h3>

            <p class="small text-muted-gold mt-2" style="line-height: 1.6">
              {{ service.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Experience -->
    <section class="section-pad bg-secondary-section">
      <SectionHeading eyebrow="Career Path" title="Experience" />

      <div style="max-width: 700px; margin: 0 auto">
        <div
          v-reveal
          class="card-luxury p-4 p-md-5"
          style="border-left: 2px solid rgba(212,175,55,0.5)"
          v-for="exp in experience"
          :key="exp.role"
        >
          <div class="d-flex flex-wrap justify-content-between align-items-baseline gap-2">
            <h3
              class="font-display fw-medium"
              style="color: var(--ivory); font-size: 1.4rem"
            >
              {{ exp.role }}
            </h3>

            <span class="small text-uppercase text-gold" style="opacity: 0.8">
              {{ exp.period }}
            </span>
          </div>

          <p class="small text-muted-gold mt-1">{{ exp.org }}</p>

          <ul class="list-unstyled mt-3 mb-0">
            <li
              v-for="point in exp.points"
              :key="point"
              class="small text-muted-gold d-flex align-items-start gap-2 mb-2"
            >
              <span
                class="mt-2"
                style="width: 4px; height: 4px; border-radius: 50%; background: var(--gold); flex-shrink: 0"
              ></span>

              {{ point }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Projects -->
    <section id="projects" class="section-pad">
      <SectionHeading eyebrow="Selected Work" title="Projects" />

      <div class="row g-4" style="max-width: 1000px; margin: 0 auto">
        <div
          class="col-12 col-md-6"
          v-for="project in projects"
          :key="project.title"
        >
          <ProjectCard :project="project" />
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
            <h3
              class="font-display"
              style="color: var(--ivory); font-size: 1.1rem"
            >
              {{ cert.title }}
            </h3>

            <p class="small text-muted-gold mb-0">
              {{ cert.issuer }}
            </p>
          </div>

          <span class="small text-uppercase text-gold" style="opacity: 0.8">
            {{ cert.period }}
          </span>
        </div>
      </div>
    </section>

    <!-- Education -->
    <section class="section-pad">
      <SectionHeading eyebrow="Academic Background" title="Education" />

      <div style="max-width: 700px; margin: 0 auto">
        <div
          v-reveal
          class="card-luxury p-4 p-md-5 mb-4"
          v-for="edu in education"
          :key="edu.degree"
        >
          <div class="d-flex flex-wrap justify-content-between align-items-baseline gap-2">
            <h3
              class="font-display fw-medium"
              style="color: var(--ivory); font-size: 1.4rem"
            >
              {{ edu.degree }}
            </h3>

            <span class="small text-uppercase text-gold" style="opacity: 0.8">
              {{ edu.period }}
            </span>
          </div>

          <p class="small text-muted-gold mt-1">{{ edu.school }}</p>

          <p class="small text-muted-gold mt-3" style="line-height: 1.7">
            {{ edu.detail }}
          </p>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="section-pad bg-secondary-section">
      <SectionHeading eyebrow="Let's Connect" title="Contact" />

      <div
        class="d-flex flex-column align-items-center gap-4"
        style="max-width: 600px; margin: 0 auto"
      >
        <p
          v-reveal
          class="text-center small text-muted-gold"
          style="line-height: 1.7"
        >
          Have a project in mind or an opportunity to discuss?
          I'd love to hear from you.
        </p>

        <div v-reveal class="d-flex flex-wrap justify-content-center gap-3">
          <a
            href="mailto:mohamedwaledsa@gmail.com"
            class="btn-outline-gold"
          >
            <i class="bi bi-envelope"></i> gmail
          </a>

          <a
            href="https://www.linkedin.com/in/mohamed-waled-elsayed"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline-gold"
          >
            <i class="bi bi-linkedin"></i> LinkedIn
          </a>

          <a
            href="https://github.com/M07medwaled"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline-gold"
          >
            <i class="bi bi-github"></i> Github
          </a>
        </div>

        <!-- View CV -->
        <a
          v-reveal
          href="/Mohamed-Waled-CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-gold"
        >
          <i class="bi bi-file-earmark-pdf"></i>
          View CV
        </a>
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
  frontendSkills,
  frontendServices,
  frontendExperience,
  frontendEducation,
  frontendCertificates,
  frontendProjects,
} from '../data/frontendData'

export default {
  name: 'FrontEndView',

  components: {
    GoldGlow,
    SectionHeading,
    SkillBar,
    ProjectCard,
  },

  data() {
    return {
      skills: frontendSkills,
      services: frontendServices,
      experience: frontendExperience,
      education: frontendEducation,
      certificates: frontendCertificates,
      projects: frontendProjects,
    }
  },
}
</script>
