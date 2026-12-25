<script setup lang="ts">
import { NAV_LINKS, PROFILE } from '~/data/portfolio'

const { copyText } = useClipboardToast()
const dialog = ref<HTMLDialogElement>()
const shortcut = ref('Ctrl K')
let scrollLock: {
  x: number
  y: number
  position: string
  top: string
  left: string
  width: string
  overflow: string
} | undefined

type Command = { label: string } & ({ href: string } | { value: string })

const actions: Command[] = [
  { label: 'Back to top', href: '#top' },
  ...NAV_LINKS,
  { label: 'Copy email', value: PROFILE.email },
  { label: 'Copy phone', value: PROFILE.phone },
  { label: 'View CV', href: PROFILE.cvUrl },
  { label: 'Visit GitHub', href: PROFILE.githubUrl },
]
function openMenu() {
  if (!dialog.value || dialog.value.open) return
  const body = document.body.style
  const root = document.documentElement.style
  scrollLock = {
    x: window.scrollX,
    y: window.scrollY,
    position: body.position,
    top: body.top,
    left: body.left,
    width: body.width,
    overflow: root.overflow,
  }
  body.position = 'fixed'
  body.top = `-${scrollLock.y}px`
  body.left = `-${scrollLock.x}px`
  body.width = '100%'
  root.overflow = 'hidden'
  dialog.value.showModal()
  dialog.value.querySelector<HTMLElement>('.command-item')?.focus()
}

function unlockScroll() {
  if (!scrollLock) return
  const { x, y, position, top, left, width, overflow } = scrollLock
  scrollLock = undefined
  const body = document.body.style
  const root = document.documentElement.style
  body.position = position
  body.top = top
  body.left = left
  body.width = width
  root.overflow = overflow
  const scrollBehavior = root.scrollBehavior
  root.scrollBehavior = 'auto'
  window.scrollTo(x, y)
  root.scrollBehavior = scrollBehavior
}

function closeMenu() {
  unlockScroll()
  dialog.value?.close()
}

function onShortcut(event: KeyboardEvent) {
  if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k' || event.altKey || event.shiftKey) return
  event.preventDefault()
  if (event.repeat) return
  if (dialog.value?.open) closeMenu()
  else openMenu()
}

function moveFocus(direction: number) {
  if (!dialog.value) return
  const items = Array.from(dialog.value.querySelectorAll<HTMLElement>('.command-item, .command-close'))
  const current = items.findIndex(item => item === document.activeElement)
  items[(current + direction + items.length) % items.length]?.focus()
}

onMounted(() => {
  if (/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.value = '⌘ K'
  window.addEventListener('keydown', onShortcut)
})
onUnmounted(() => {
  window.removeEventListener('keydown', onShortcut)
  unlockScroll()
})
</script>

<template>
  <button class="icon-btn" type="button" aria-label="Open command menu" aria-haspopup="dialog"
    aria-keyshortcuts="Control+k Meta+k" :title="`Commands (${shortcut})`" @click="openMenu">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
    <kbd class="shortcut">{{ shortcut }}</kbd>
  </button>

  <dialog ref="dialog" class="commands" aria-labelledby="commands-title" @click.self="closeMenu"
    @close="unlockScroll" @cancel.prevent="closeMenu" @keydown.esc.prevent="closeMenu"
    @keydown.down.prevent="moveFocus(1)" @keydown.up.prevent="moveFocus(-1)">
    <div class="command-heading">
      <h2 id="commands-title">Quick actions</h2>
      <button type="button" class="icon-btn command-close" aria-label="Close commands" @click="closeMenu">Esc</button>
    </div>
    <div class="command-list">
      <template v-for="action in actions" :key="action.label">
        <button v-if="'value' in action" type="button" class="command-item"
          @click="closeMenu(); copyText(action.value, `Copied: ${action.value}`)">
          {{ action.label }} <small>{{ action.value }}</small>
        </button>
        <a v-else class="command-item" :href="action.href" :target="action.href.startsWith('#') ? undefined : '_blank'"
          rel="noopener noreferrer" @click="closeMenu">
          {{ action.label }} <small aria-hidden="true">{{ action.href.startsWith('#') ? '→' : '↗' }}</small>
        </a>
      </template>
    </div>
  </dialog>
</template>

<style scoped>
.shortcut {
  display: none;
  font-family: var(--font-mono);
}

@media (min-width: 960px) {
  .shortcut { display: inline; }
}

.commands {
  width: min(460px, 92vw);
  max-height: 80dvh;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0;
  color: var(--text-primary);
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.commands::backdrop {
  background: rgb(9 9 18 / 52%);
  backdrop-filter: blur(6px);
}

.command-heading,
.command-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px;
}

.command-heading {
  border-bottom: 1px solid var(--border-subtle);
}

.command-heading h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.command-list {
  padding: 8px;
}

.command-item {
  width: 100%;
  flex-wrap: wrap;
  font-size: 14px;
  line-height: 1.5;
  border-radius: var(--radius-sm);
}

.command-item small {
  color: var(--text-secondary);
}

.command-item:hover,
.command-item:focus-visible {
  color: var(--accent);
  background: var(--accent-soft);
}
</style>
