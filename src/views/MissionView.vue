<script setup>
import { computed } from 'vue';
import MissionShell from '../components/game/MissionShell.vue';
import StateSim from '../components/sims/StateSim.vue';
import EffectSim from '../components/sims/EffectSim.vue';
import CleanupSim from '../components/sims/CleanupSim.vue';
import DerivedSim from '../components/sims/DerivedSim.vue';
import { missionById } from '../data/missions.js';
import { useI18n } from '../composables/useI18n.js';

// uma view para as 4 fases: escolhe a simulação pelo id
const props = defineProps({ id: { type: String, required: true } });
const SIMS = { estado: StateSim, efeito: EffectSim, limpeza: CleanupSim, derivado: DerivedSim };

const { t } = useI18n();
const mission = computed(() => missionById(props.id));
</script>

<template>
  <MissionShell :key="id" :mission="mission">
    <template #sim="{ step, outcome, status, txt }">
      <component
        :is="SIMS[id]"
        :step="step"
        :outcome="outcome"
        :status="status"
        :txt="txt"
        :common="t.ms.common"
        :context="mission.context"
      />
    </template>
  </MissionShell>
</template>
