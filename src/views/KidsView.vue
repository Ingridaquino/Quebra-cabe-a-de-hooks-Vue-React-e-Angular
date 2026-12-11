<script setup>
import PageHeader from '../components/shared/PageHeader.vue';
import LearnTabs from '../components/shared/LearnTabs.vue';
import PageNav from '../components/shared/PageNav.vue';
import KidStory from '../components/kids/KidStory.vue';
import ScoreboardArt from '../components/kids/ScoreboardArt.vue';
import DoorbellArt from '../components/kids/DoorbellArt.vue';
import RoomLightArt from '../components/kids/RoomLightArt.vue';
import TeacherTrio from '../components/kids/TeacherTrio.vue';
import { useI18n } from '../composables/useI18n.js';

const { t } = useI18n();
</script>

<template>
  <section>
    <LearnTabs />
    <PageHeader :kicker="t.kid.k" :title="t.kid.h" :lead="t.kid.lead" />

    <KidStory :title="t.kid.s1[0]" :html="t.kid.s1[1]">
      <ScoreboardArt :label="t.kid.a1" :word="t.kid.goals" :button="t.kid.goalBtn" />
    </KidStory>
    <KidStory :title="t.kid.s2[0]" :html="t.kid.s2[1]" flip>
      <DoorbellArt :label="t.kid.a2" :bark="t.kid.bark" />
    </KidStory>
    <KidStory :title="t.kid.s3[0]" :html="t.kid.s3[1]">
      <RoomLightArt :label="t.kid.a3" :on="t.kid.on" :off="t.kid.off" />
    </KidStory>

    <div class="sec">
      <h2>{{ t.kid.diffH }}</h2>
      <p>{{ t.kid.diffP }}</p>
      <TeacherTrio :texts="t.kid.trio" />
    </div>

    <PageNav prev="jogo" next="junior" />
  </section>
</template>
