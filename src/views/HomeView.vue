<script setup>
import { computed } from 'vue';
import Mascot from '../components/game/Mascot.vue';
import MascotSays from '../components/game/MascotSays.vue';
import StarRow from '../components/game/StarRow.vue';
import PhaseArt from '../components/home/PhaseArt.vue';
import CounterDemo from '../components/home/CounterDemo.vue';
import PathCards from '../components/home/PathCards.vue';
import { MISSIONS } from '../data/missions.js';
import { useI18n } from '../composables/useI18n.js';
import { useProgress } from '../composables/useProgress.js';

const { t } = useI18n();
const { stars, completed, clearAll } = useProgress();
const h = computed(() => t.value.ms.home);

// o botão principal leva à primeira fase ainda sem estrelas
const nextMission = computed(() => MISSIONS.findIndex((m) => !stars[m.id]));
const cta = computed(() => (nextMission.value === -1
  ? { href: '#jogo', text: h.value.again }
  : { href: '#' + MISSIONS[nextMission.value].id, text: h.value.start(nextMission.value + 1) }));
const hello = computed(() => (completed.value === MISSIONS.length ? h.value.helloDone(t.value.ms.mascot) : h.value.hello(t.value.ms.mascot)));
const anyStars = computed(() => Object.values(stars).some(Boolean));
</script>

<template>
  <section>
    <div class="hero">
      <div>
        <p class="tag">{{ h.tag }}</p>
        <h1 tabindex="-1">{{ h.title }}</h1>
        <p class="lead" v-html="h.lead"></p>
        <div class="cta">
          <a class="go" :href="cta.href">{{ cta.text }}</a>
          <span class="prog">{{ h.progress(completed) }}</span>
        </div>
      </div>
      <div class="art" aria-hidden="true">
        <span class="orb o1"></span><span class="orb o2"></span><span class="orb o3"></span><span class="orb o4"></span>
        <Mascot class="big" mood="happy" color="var(--m1)" />
      </div>
    </div>

    <MascotSays class="hello" :html="hello" color="var(--m1)" :name="t.ms.mascot" />

    <h2 class="h2">{{ h.map }}</h2>
    <div class="map">
      <a v-for="(m, i) in MISSIONS" :key="m.id" class="phase" :href="'#' + m.id" :style="{ '--mc': m.color }">
        <span class="badge">{{ i + 1 }}</span>
        <PhaseArt :id="m.id" />
        <b>{{ t.ms[m.id].title }}</b>
        <code>{{ t.ms[m.id].concept }}</code>
        <span class="txt">{{ t.ms[m.id].card }}</span>
        <span class="foot">
          <StarRow :value="stars[m.id]" :label="t.ms.starsOf(stars[m.id])" :size="18" />
          <span class="play">{{ h.play }}</span>
        </span>
      </a>
      <a class="phase final" href="#jogo" style="--mc: var(--ink)">
        <span class="badge">★</span>
        <PhaseArt id="jogo" />
        <b>{{ h.final }}</b>
        <code>{{ h.finalTag }}</code>
        <span class="txt">{{ h.finalText }}</span>
        <span class="foot">
          <StarRow :value="stars.desafio" :label="t.ms.starsOf(stars.desafio)" :size="18" />
          <span class="play">{{ h.play }}</span>
        </span>
      </a>
    </div>

    <h2 class="h2">{{ h.howH }}</h2>
    <ol class="how">
      <li v-for="(step, i) in h.how" :key="i"><span class="n">{{ i + 1 }}</span><b>{{ step[0] }}</b><span>{{ step[1] }}</span></li>
    </ol>

    <div class="warm">
      <h2 class="h2">{{ h.demoH }}</h2>
      <p class="sub">{{ h.demoP }}</p>
      <CounterDemo />
    </div>

    <h2 class="h2">{{ h.learnH }}</h2>
    <PathCards class="learn" :paths="h.learn" />

    <button v-if="anyStars" class="ghost reset" @click="clearAll">{{ h.resetAll }}</button>
  </section>
</template>

<style scoped>
.hero { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 24px; align-items: center; }
.tag { display: inline-block; margin: 0 0 12px; font-size: 13px; font-weight: 700; background: var(--card); border: 2px solid var(--line); padding: 3px 12px; border-radius: 999px; }
h1 { font-size: clamp(40px, 7vw, 68px); line-height: 1; }
h1:focus { outline: none; }
.lead { font-size: 18px; color: var(--mut); max-width: 56ch; margin: 16px 0 0; }
.lead :deep(b) { color: var(--ink); }
.cta { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin-top: 24px; }
.go { text-decoration: none; background: var(--m1); color: light-dark(#fff, #10121a); font: 700 17px "Fredoka", sans-serif; padding: 13px 22px; border-radius: 14px; box-shadow: 0 4px 0 color-mix(in srgb, var(--m1) 60%, #000); transition: transform .1s; }
.go:hover { transform: translateY(-2px); }
.go:active { transform: translateY(2px); box-shadow: 0 2px 0 color-mix(in srgb, var(--m1) 60%, #000); }
.prog { font-size: 14px; color: var(--mut); font-weight: 600; }
.art { position: relative; aspect-ratio: 1; max-width: 340px; justify-self: center; width: 100%; display: grid; place-items: center; }
.art::before { content: ""; position: absolute; inset: 10%; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--m1) 22%, transparent), transparent 70%); }
.big { width: 72%; height: 72%; position: relative; }
.orb { position: absolute; border-radius: 50%; animation: orbit 6s ease-in-out infinite; }
.o1 { width: 18px; height: 18px; background: var(--m2); top: 12%; left: 14%; }
.o2 { width: 14px; height: 14px; background: var(--m3); top: 22%; right: 10%; animation-delay: -1.5s; }
.o3 { width: 20px; height: 20px; background: var(--sun); bottom: 18%; right: 14%; animation-delay: -3s; }
.o4 { width: 12px; height: 12px; background: var(--m4); bottom: 24%; left: 10%; animation-delay: -4.5s; }
@keyframes orbit { 50% { transform: translateY(-14px); } }
.hello { margin-top: 8px; }
.h2 { font-size: 28px; margin: 56px 0 16px; }
.map { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 150px), 1fr)); gap: 16px 12px; }
.phase { position: relative; text-decoration: none; display: flex; flex-direction: column; gap: 6px; background: var(--card); border: 2px solid color-mix(in srgb, var(--mc) 50%, var(--line)); border-radius: 20px; padding: 14px; box-shadow: 0 5px 0 color-mix(in srgb, var(--mc) 35%, var(--line)); transition: transform .2s, box-shadow .2s; }
.phase:hover { transform: translateY(-4px) rotate(-.6deg); box-shadow: 0 9px 0 color-mix(in srgb, var(--mc) 45%, var(--line)); }
.badge { position: absolute; top: -12px; left: -10px; width: 32px; height: 32px; border-radius: 50%; background: var(--mc); color: light-dark(#fff, #10121a); display: grid; place-items: center; font: 700 16px "Fredoka", sans-serif; box-shadow: 0 2px 0 rgb(0 0 0 / .2); }
.final .badge { color: var(--sun); }
.phase b { font: 600 19px "Fredoka", sans-serif; line-height: 1.15; margin-top: 4px; }
.phase code { font-size: 12px; color: var(--mc); font-weight: 600; }
.final code { color: var(--mut); }
.txt { font-size: 14.5px; color: var(--mut); flex: 1; }
.foot { display: flex; justify-content: space-between; align-items: center; margin-top: 6px; }
.play { font-weight: 700; font-size: 14px; color: var(--mc); }
.final .play { color: var(--ink); }
.how { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.how li { background: var(--card); border: 2px solid var(--line); border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 6px; }
.how .n { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; font: 700 15px "Fredoka", sans-serif; color: light-dark(#fff, #10121a); }
.how li:nth-child(1) .n { background: var(--m1); } .how li:nth-child(2) .n { background: var(--m2); } .how li:nth-child(3) .n { background: var(--m3); }
.how b { font: 600 18px "Fredoka", sans-serif; }
.how span:last-child { font-size: 15px; color: var(--mut); }
.warm { margin-top: 56px; background: var(--card); border: 2px solid var(--line); border-radius: 24px; padding: clamp(16px, 3vw, 28px); }
.warm .h2 { margin-top: 0; }
.sub { color: var(--mut); margin: -6px 0 0; max-width: 70ch; }
.learn { margin-top: 0; }
.reset { margin-top: 32px; }
@media (max-width: 760px) {
  .hero { grid-template-columns: minmax(0, 1fr); }
  .art { max-width: 200px; order: -1; }
  .how { grid-template-columns: minmax(0, 1fr); }
}
</style>
