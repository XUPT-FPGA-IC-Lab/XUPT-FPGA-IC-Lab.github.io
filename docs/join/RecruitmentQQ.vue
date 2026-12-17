<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import qrImage from './assets/qq-recruitment.png'

const groupNumber = '975350856'
const root = ref<HTMLElement | null>(null)
const open = ref(false)
const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

function preview(event: PointerEvent) {
  if (event.pointerType === 'mouse') open.value = true
}

function hideOnPointerLeave(event: PointerEvent) {
  if (event.pointerType === 'mouse') open.value = false
}

function hide() {
  open.value = false
}

function hideOnFocusOut(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (!next || !(event.currentTarget as HTMLElement).contains(next)) hide()
}

function onClick() {
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    void copy()
  } else {
    open.value = true
  }
}

async function copy() {
  try {
    await navigator.clipboard.writeText(groupNumber)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = groupNumber
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    textarea.remove()
  }

  copied.value = true
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 2000)
}

function hideOnPointerDown(event: PointerEvent) {
  if (open.value && !root.value?.contains(event.target as Node)) hide()
}

onMounted(() => {
  window.addEventListener('pointerdown', hideOnPointerDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('pointerdown', hideOnPointerDown)
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<template>
  <div ref="root" class="qq-qr">
    <span>详情请进入纳新 QQ 群了解：</span>
    <span
      class="qq-qr-target"
      @pointerenter="preview"
      @pointerleave="hideOnPointerLeave"
      @focusout="hideOnFocusOut"
      @keydown.escape="hide"
    >
      <button
        type="button"
        class="qq-qr-number"
        :title="copied ? '已复制' : '复制群号'"
        aria-controls="qq-qr-panel"
        :aria-expanded="open"
        @click="onClick"
        @focus="open = true"
      >
        {{ groupNumber }}
      </button>
      <span v-show="open" id="qq-qr-panel" class="qq-qr-panel">
        <img
          :src="qrImage"
          alt="FPGA 与 IC 创新实验室纳新 QQ 群二维码，群号 975350856"
          width="1284"
          height="2286"
          loading="lazy"
        />
        <button type="button" class="qq-qr-copy" @click="copy">
          {{ copied ? '已复制' : '复制' }}
        </button>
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
.qq-qr-copy {
  display: none;
}
@media (max-width: 40rem) {
  .qq-qr-panel {
    position: fixed;
    inset-block-start: 50%;
    inset-inline-start: 50%;
    transform: translate(-50%, -50%);
    z-index: 100;
    width: min(17rem, calc(100vw - 2rem));
    max-height: calc(100vh - 2rem);
    max-height: calc(100dvh - 2rem);
    overflow-y: auto;
  }
  .qq-qr-copy {
    display: block;
    width: 100%;
    margin-top: .5rem;
    padding: .5rem;
    border: 0;
    border-radius: .375rem;
    background: var(--vp-c-brand-1);
    color: var(--vp-c-white);
    font: inherit;
    font-weight: 600;
    line-height: 1.5;
    cursor: pointer;
  }
  .qq-qr-copy:active {
    background: var(--vp-c-brand-3);
  }
  .qq-qr-copy:focus-visible {
    outline: 2px solid var(--lab-accent);
    outline-offset: 2px;
  }
}
</style>
