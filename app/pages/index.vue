<template>
  <div class="space-y-24 sm:space-y-32">
    <!-- Hero -->
    <section class="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]" aria-labelledby="hero-title">
      <div class="space-y-7">
        <p class="eyebrow">Enseignant-chercheur · IUT de Troyes · Développeur web</p>
        <h1 id="hero-title" class="text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
          Je conçois des systèmes fiables et des outils web qui <span class="hl">servent vraiment</span>.
        </h1>
        <p class="max-w-prose text-lg text-muted">
          Chercheur en automatique au CReSTIC, je travaille sur la synthèse de contrôleurs corrects par construction et
          sur les jumeaux numériques de systèmes de production. Développeur Symfony et Vue, je construis aussi des
          applications métiers et des plateformes pédagogiques, publiées en open source.
        </p>
        <ul class="flex flex-wrap gap-2" aria-label="Domaines">
          <li v-for="t in tags" :key="t" class="tag">{{ t }}</li>
        </ul>
        <div class="flex flex-wrap gap-3 pt-1">
          <NuxtLink to="/realisations" class="btn btn-primary">
            Voir les réalisations
            <ArrowRightIcon class="h-4 w-4" aria-hidden="true" />
          </NuxtLink>
          <a href="#contact" class="btn btn-ghost">Me contacter</a>
        </div>
      </div>

      <div class="relative mx-auto w-64 sm:w-72">
        <div class="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-[2rem] bg-surface" aria-hidden="true"></div>
        <img
          :src="site.avatar"
          alt="Logo « da_ » de David Annebicque"
          width="512"
          height="512"
          fetchpriority="high"
          class="relative aspect-square w-full rounded-[2rem] border-2 border-fg object-cover"
        />
      </div>
    </section>

    <!-- Ce que je fais -->
    <section aria-labelledby="focus-title">
      <p class="eyebrow">Trois façons de travailler</p>
      <h2 id="focus-title" class="mt-2 text-3xl font-bold sm:text-4xl">Enseigner, construire, mesurer.</h2>
      <div class="mt-10 grid gap-10 md:grid-cols-3">
        <article v-for="f in focusAreas" :key="f.title" class="space-y-4">
          <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-on">
            <component :is="f.icon" class="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 class="text-xl font-bold">{{ f.title }}</h3>
          <p class="text-muted">{{ f.description }}</p>
        </article>
      </div>
    </section>

    <!-- Recherche -->
    <section
      aria-labelledby="recherche-title"
      class="rounded-3xl border border-line bg-panel p-8 sm:p-12"
    >
      <p class="eyebrow">Recherche · CReSTIC</p>
      <h2 id="recherche-title" class="mt-2 max-w-3xl text-3xl font-bold sm:text-4xl">
        De la synthèse de contrôleurs aux jumeaux numériques.
      </h2>
      <p class="mt-5 max-w-prose text-lg text-muted">
        Je mène mes recherches au CReSTIC, à l'Université de Reims Champagne-Ardenne, en automatique et en
        informatique industrielle. Trois axes, que l'on retrouve dans mes publications et dans mes outils open source.
      </p>
      <div class="mt-10 grid gap-10 md:grid-cols-3">
        <article v-for="r in researchAreas" :key="r.title" class="space-y-4">
          <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-on">
            <component :is="r.icon" class="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 class="text-xl font-bold">{{ r.title }}</h3>
          <p class="text-muted">{{ r.description }}</p>
          <p v-if="r.to || r.href">
            <NuxtLink v-if="r.to" :to="r.to" class="link">{{ r.linkLabel }}</NuxtLink>
            <ExtLink v-else :href="r.href!" class="link">{{ r.linkLabel }}</ExtLink>
          </p>
        </article>
      </div>
      <div class="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        <NuxtLink to="/recherche" class="link">Toute ma recherche</NuxtLink>
        <NuxtLink to="/publications" class="link">Mes publications</NuxtLink>
        <NuxtLink to="/realisations" class="link">Les outils associés</NuxtLink>
      </div>
    </section>

    <!-- Transformation numérique -->
    <section aria-labelledby="usage-title">
      <p class="eyebrow">Transformation numérique</p>
      <h2 id="usage-title" class="mt-2 max-w-3xl text-3xl font-bold sm:text-4xl">
        Des outils utilisés par des milliers d'étudiants et d'enseignants.
      </h2>
      <p class="mt-5 max-w-prose text-lg text-muted">
        Directeur adjoint de l'IUT de Troyes en charge de l'innovation pédagogique et de la transformation numérique
        depuis 2021, référent du groupe de travail IA de l'ADIUT depuis octobre 2026, je conçois les outils que mes
        collègues utilisent au quotidien.
      </p>
      <dl class="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
        <div v-for="f in figures" :key="f.label">
          <dt class="sr-only">{{ f.label }}</dt>
          <dd>
            <span class="font-display text-5xl font-extrabold">{{ f.value }}</span>
            <span class="mt-2 block text-muted">{{ f.label }}</span>
          </dd>
        </div>
      </dl>
    </section>

    <!-- Réalisations -->
    <section>
      <SectionHeading eyebrow="Réalisations" title="Des outils ouverts, du terrain à la recherche">
        <NuxtLink to="/realisations" class="link whitespace-nowrap">Tous les projets</NuxtLink>
      </SectionHeading>
      <div class="mt-8 border-t border-line">
        <ProjectItem v-for="p in featured" :key="p.title" :project="p" />
      </div>
    </section>

    <ContactBand />
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import {
  AcademicCapIcon,
  ArrowRightIcon,
  ChartBarSquareIcon,
  CircleStackIcon,
  CodeBracketSquareIcon,
  CpuChipIcon,
  ShieldCheckIcon
} from '@heroicons/vue/24/outline'
import projectsData from '~/data/projects.json'
import { site } from '~/data/site'

const tags = ['Industrie 4.0', 'Jumeaux numériques', 'Synthèse de contrôleurs', 'Symfony', 'Vue.js', 'Accessibilité']

const featured = projectsData.projects.filter((p) => p.featured)

interface ResearchArea {
  title: string
  description: string
  icon: Component
  linkLabel?: string
  to?: string
  href?: string
}

const researchAreas: ResearchArea[] = [
  {
    title: 'Synthèse de contrôleurs corrects par construction',
    description:
      "Systèmes à événements discrets, théorie du contrôle supervisé, programmation par contraintes : concevoir des contrôleurs logiques dont les propriétés sont garanties dès la conception, jusqu'au code ST (IEC 61131-3) généré depuis GRAFCET. J'explore aussi l'apprentissage par renforcement.",
    icon: ShieldCheckIcon,
    linkLabel: 'SFC Editor, éditeur de GRAFCET',
    to: '/realisations'
  },
  {
    title: 'Données, jumeaux numériques et industrie 4.0',
    description:
      "Brancher un jumeau numérique sur des systèmes de production existants, faire circuler des données qui ont du sens (normalisation ou médiation) et aider au diagnostic, avec Renault, Prosyst et dans le projet ANR DT4CPS.",
    icon: CpuChipIcon,
    linkLabel: 'Le projet ANR DT4CPS',
    href: 'https://anr.fr/Projet-ANR-23-CE10-0010'
  },
  {
    title: "L'humain et l'apprentissage",
    description:
      "Ma thèse portait sur l'aide à la décision et la coopération homme-machine dans le contrôle du trafic aérien. Je la prolonge en mettant la simulation et le jumeau numérique au service de l'apprentissage, avec HOME I/O et FACTORY I/O.",
    icon: CircleStackIcon
  }
]

const figures = [
  { value: '4 000', label: "étudiants suivis dans l'intranet des IUT de Troyes et de Reims-Châlons-Charleville" },
  { value: '9 600', label: 'pages de programmes BUT générées pour 24 spécialités avec ORéBUT' },
  { value: '170', label: 'formations et 350 parcours collectés et publiés avec ORéOF' }
]

const focusAreas = [
  {
    title: 'Enseigner',
    description: 'Transmettre les fondamentaux du développement web et de l\'accessibilité par des situations concrètes et progressives.',
    icon: AcademicCapIcon
  },
  {
    title: 'Construire',
    description: 'Développer des outils métiers et des bibliothèques open source qui simplifient le suivi, les formations et les usages.',
    icon: CodeBracketSquareIcon
  },
  {
    title: 'Mesurer',
    description: "Analyser les données, des parcours d'apprentissage aux systèmes de production, pour décider et mieux accompagner.",
    icon: ChartBarSquareIcon
  }
]

usePageSeo({
  title: 'Accueil',
  description: "David Annebicque, enseignant-chercheur à l'IUT de Troyes et au CReSTIC : synthèse de contrôleurs, jumeaux numériques, industrie 4.0, et développeur web Symfony, Vue et Nuxt. Recherche, réalisations, enseignements et contact.",
  path: '/'
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: site.name,
        url: site.url,
        image: `${site.url}/images/avatar.png`,
        jobTitle: 'Maître de conférences',
        worksFor: { '@type': 'CollegeOrUniversity', name: 'IUT de Troyes, Université de Reims Champagne-Ardenne' },
        affiliation: { '@type': 'Organization', name: 'CReSTIC, Université de Reims Champagne-Ardenne' },
        knowsAbout: ['Automatique', 'Systèmes à événements discrets', 'Synthèse de contrôleurs logiques', 'GRAFCET', 'Jumeaux numériques', 'Industrie 4.0', 'Coopération homme-machine', 'Symfony', 'Vue.js', 'Accessibilité numérique'],
        sameAs: [site.github, site.linkedin]
      })
    }
  ]
})
</script>
