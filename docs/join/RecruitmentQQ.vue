<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import qrImage from './assets/qq-recruitment.png'

const hovering = ref(false)

function preview(event: PointerEvent) {
  if (event.pointerType === 'mouse') hovering.value = true
}

function dismiss(event: KeyboardEvent) {
  if (event.key === 'Escape') hovering.value = false
}

onMounted(() => window.addEventListener('keydown', dismiss))
onUnmounted(() => window.removeEventListener('keydown', dismiss))
</script>

<template>
  <div class="qq-qr">
    <span>详情请进入纳新 QQ 群了解：</span>
    <span class="qq-qr-target" @pointerleave="hovering = false">
      <strong class="qq-qr-number" @pointerenter="preview">975350856</strong>
      <span v-show="hovering" class="qq-qr-panel">
        <img
          :src="qrImage"
          alt="FPGA 与 IC 创新实验室纳新 QQ 群二维码，群号 975350856"
          width="1284"
          height="2286"
          loading="lazy"
        />
      </span>
    </span>
  </div>
</template>

<style scoped>
.qq-qr {
  position: relative;
  margin: 1rem 0;
  line-height: 1.75;
}
.qq-qr-target {
  display: inline-block;
}
.qq-qr-number {
  color: var(--vp-c-brand-1);
  text-decoration: underline dashed;
  text-underline-offset: .24em;
}
.qq-qr-panel {
  position: absolute;
  z-index: 2;
  inset-block-start: 100%;
  inset-inline-start: 0;
  width: min(17rem, 100%);
  padding: .5rem;
  border: 1px solid var(--lab-line);
  border-radius: .625rem;
  background: var(--vp-c-bg);
  box-shadow: 0 8px 24px rgb(0 0 0 / 16%);
}
.qq-qr-panel img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: .375rem;
}
</style>
