<script setup lang="ts">
import { ref } from 'vue'
import qrImage from './assets/qq-recruitment.png'

const open = ref(false)

function preview(event: PointerEvent) {
  if (event.pointerType === 'mouse') open.value = true
}

function hideOnPointerLeave(event: PointerEvent) {
  if (event.pointerType === 'mouse') open.value = false
}

function hide() {
  open.value = false
}
</script>

<template>
  <div class="qq-qr">
    <span>详情请进入纳新 QQ 群了解：</span>
    <span
      class="qq-qr-target"
      @pointerenter="preview"
      @pointerleave="hideOnPointerLeave"
    >
      <button
        type="button"
        class="qq-qr-number"
        aria-controls="qq-qr-panel"
        :aria-expanded="open"
        @click="open = true"
        @focus="open = true"
        @blur="hide"
        @keydown.escape="hide"
      >
        975350856
      </button>
      <span v-show="open" id="qq-qr-panel" class="qq-qr-panel">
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
  padding: 0;
  border: 0;
  background: none;
  color: var(--vp-c-brand-1);
  font: inherit;
  font-weight: 600;
  text-decoration: underline dashed;
  text-underline-offset: .24em;
  cursor: pointer;
}
.qq-qr-number:focus-visible {
  outline: 2px solid var(--lab-accent);
  outline-offset: 3px;
  border-radius: .2rem;
}
.qq-qr-panel {
  position: absolute;
  z-index: 2;
  inset-block-start: 100%;
  inset-inline-start: 0;
  width: min(17rem, 100%);
  padding: .5rem;
  border: 1px solid var(--lab-line);
  border-radius: .5rem;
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
