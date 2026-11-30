<script setup lang="ts">
import { version } from '../../../package.json'
import { t } from '../../i18n/index'
</script>

<template>
  <p class="project-version"
    ><span>{{ t('项目版本') }}</span
    ><span
      class="project-version-value"
      translate="no"
      >v{{ version }}</span
    ></p
  >
</template>

<style scoped>
.project-version {
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
  margin: 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
}
.project-version-value {
  color: var(--text);
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}
</style>
