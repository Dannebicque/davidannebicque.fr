<template>
  <div class="space-y-20 sm:space-y-28">
    <PageHero eyebrow="Recherche · CReSTIC" title="L'humain au centre des systèmes automatisés.">
      Aide à la décision, commande sûre, données et jumeaux numériques : un fil rouge qui va de ma thèse aux doctorants
      que j'encadre.
    </PageHero>

    <section aria-labelledby="fil-title">
      <SectionHeading id="fil-title" eyebrow="Le fil rouge" title="Aider à décider, concevoir et apprendre." />
      <div class="mt-8 max-w-prose space-y-5 text-lg">
        <p v-for="p in recherche.filRouge" :key="p">{{ p }}</p>
      </div>
      <ol class="mt-12 border-t border-line">
        <li
          v-for="c in recherche.chrono"
          :key="c.titre"
          class="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[9rem_minmax(0,1fr)]"
        >
          <p class="font-mono text-sm text-muted">{{ c.periode }}</p>
          <div>
            <h3 class="text-lg font-bold">{{ c.titre }}</h3>
            <p class="text-muted">{{ c.texte }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section v-for="axe in axes" :id="axe.id" :key="axe.id" :aria-labelledby="`${axe.id}-title`" class="scroll-mt-24">
      <div class="flex items-start gap-4">
        <span class="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-surface text-on">
          <component :is="axe.icon" class="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <p class="eyebrow">Axe de recherche</p>
          <h2 :id="`${axe.id}-title`" class="mt-1 max-w-3xl text-3xl font-bold sm:text-4xl">{{ axe.titre }}</h2>
        </div>
      </div>
      <p class="mt-6 max-w-prose text-lg text-muted">{{ axe.intro }}</p>

      <h3 class="mt-10 text-xl font-bold">Thèses encadrées</h3>
      <ul class="mt-4 border-t border-line">
        <li v-for="t in axe.theses" :key="t.doctorant" class="grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-[12rem_minmax(0,1fr)]">
          <div>
            <p class="font-display text-lg font-bold">{{ t.doctorant }}</p>
            <p class="font-mono text-sm text-muted">{{ t.periode }}</p>
            <p class="mt-2 inline-flex items-center gap-1.5 rounded-full border border-fg px-2.5 py-0.5 text-xs font-semibold">
              <span class="h-1.5 w-1.5 rounded-full bg-surface" aria-hidden="true"></span>
              <span class="sr-only">Statut : </span>{{ t.statut }}
            </p>
          </div>
          <div>
            <h4 class="text-lg font-bold leading-snug">{{ t.titre }}</h4>
            <p class="mt-1 text-sm text-muted">{{ t.cadre }} · Direction : {{ t.direction }}</p>
            <p class="mt-3">{{ t.resume }}</p>
          </div>
        </li>
      </ul>

      <h3 class="mt-10 text-xl font-bold">Publications associées</h3>
      <ul class="mt-4 space-y-4">
        <li v-for="pub in axe.publications" :key="pub.href">
          <ExtLink :href="pub.href" class="font-display text-lg font-bold hover:text-accent hover:underline hover:underline-offset-4">{{ pub.titre }}</ExtLink>
          <p class="text-sm text-muted">{{ pub.auteurs }} · <span class="italic">{{ pub.lieu }}</span></p>
        </li>
      </ul>
      <p class="mt-6">
        <span class="text-muted">Outil associé : </span>
        <NuxtLink :to="axe.outil.to" class="link">{{ axe.outil.label }}</NuxtLink>
      </p>
    </section>

    <section aria-labelledby="projets-title">
      <SectionHeading id="projets-title" eyebrow="Projets" title="Projets de recherche" />
      <ul class="mt-8 border-t border-line">
        <li v-for="p in recherche.projets" :key="p.nom" class="grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-[12rem_minmax(0,1fr)]">
          <h3 class="font-display text-xl font-bold">{{ p.nom }}</h3>
          <div>
            <p class="eyebrow">{{ p.cadre }}</p>
            <p class="mt-2">{{ p.description }}</p>
            <p v-if="p.href" class="mt-2"><ExtLink :href="p.href" class="link">{{ p.lien }}</ExtLink></p>
          </div>
        </li>
      </ul>
    </section>

    <section aria-labelledby="suite-title" class="rounded-3xl border border-line bg-panel p-8 sm:p-12">
      <h2 id="suite-title" class="text-3xl font-bold">Aller plus loin</h2>
      <p class="mt-4 max-w-prose text-lg text-muted">
        La liste complète de mes publications est issue de l'archive ouverte HAL. Pour une thèse, un stage, un projet ou
        une collaboration, écrivez-moi.
      </p>
      <div class="mt-6 flex flex-wrap gap-3">
        <NuxtLink to="/publications" class="btn btn-primary">Toutes mes publications</NuxtLink>
        <NuxtLink to="/cv" class="btn btn-ghost">Mon CV</NuxtLink>
        <NuxtLink to="/contact" class="btn btn-ghost">Me contacter</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { CircleStackIcon, CpuChipIcon, ShieldCheckIcon } from '@heroicons/vue/24/outline'
import encadrement from '~/data/cv/encadrement.json'
import recherche from '~/data/recherche.json'

const icons = { commande: ShieldCheckIcon, donnees: CpuChipIcon, humain: CircleStackIcon } as const

const axes = recherche.axes.map((a) => ({
  ...a,
  icon: icons[a.id as keyof typeof icons],
  theses: a.theses.flatMap((name) => encadrement.theses.filter((t) => t.doctorant === name))
}))

usePageSeo({
  title: 'Recherche',
  description: "Recherche de David Annebicque au CReSTIC : synthèse de contrôleurs corrects par construction, jumeaux numériques, données et industrie 4.0, apprentissage. Thèses encadrées, projets et publications.",
  path: '/recherche'
})
</script>
