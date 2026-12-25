<script setup lang="ts">
import { NAV_LINKS, PROFILE } from '~/data/portfolio'

const { copyText } = useClipboardToast()
const dialog = ref<HTMLDialogElement>()
const search = ref<HTMLInputElement>()
const query = ref('')
const shortcut = ref('Ctrl K')

type Command = { label: string } & ({ href: string } | { value: string })

const actions: Command[] = [
  { label: 'Back to top', href: '#top' },
  ...NAV_LINKS,
  { label: 'Copy email', value: PROFILE.email },
  { label: 'Copy phone', value: PROFILE.phone },
  { label: 'View CV', href: PROFILE.cvUrl },
  { label: 'Visit GitHub', href: PROFILE.githubUrl },
]
const results = computed(() => actions.filter(action => {
  const text = 'value' in action ? `${action.label} ${action.value}` : action.label
  return text.toLowerCase().includes(query.value.trim().toLowerCase())
}))

function openMenu() {
  query.value = ''
  dialog.value?.showModal()
  search.value?.focus()
}

function onShortcut(event: KeyboardEvent) {
  if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k' || event.altKey || event.shiftKey) return
  event.preventDefault()
  if (event.repeat) return
  if (dialog.value?.open) dialog.value.close()
  else openMenu()
}

function moveFocus(direction: number) {
  if (!dialog.value) return
  const items = Array.from(dialog.value.querySelectorAll<HTMLElement>('input, .command-item'))
  const current = items.findIndex(item => item === document.activeElement)
  items[(current + direction + items.length) % items.length]?.focus()
}

function runFirst() {
  dialog.value?.querySelector<HTMLElement>('.command-item')?.click()
}

onMounted(() => {
  if (/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.value = '⌘ K'
  window.addEventListener('keydown', onShortcut)
})
onUnmounted(() => window.removeEventListener('keydown', onShortcut))
</script>

<template>
  <button class="icon-btn" type="button" aria-label="Open command menu" aria-haspopup="dialog"
    aria-keyshortcuts="Control+k Meta+k" :title="`Commands (${shortcut})`" @click="openMenu">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <circle cx="10" cy="10" r="7" />
      <path d="m15 15 6 6" />
    </svg>
    <kbd class="shortcut">{{ shortcut }}</kbd>
  </button>

  <dialog ref="dialog" class="commands" aria-label="Portfolio commands" @click.self="dialog?.close()"
    @keydown.esc.prevent="dialog?.close()"
    @keydown.down.prevent="moveFocus(1)" @keydown.up.prevent="moveFocus(-1)">
    <div class="command-search">
      <input ref="search" v-model="query" autofocus aria-label="Search commands" placeholder="Search commands…"
        @keydown.enter.prevent="runFirst" />
      <button type="button" class="icon-btn" aria-label="Close commands" @click="dialog?.close()">Esc</button>
    </div>
    <div class="command-list">
      <template v-for="action in results" :key="action.label">
        <button v-if="'value' in action" type="button" class="command-item"
          @click="dialog?.close(); copyText(action.value, `Copied: ${action.value}`)">
          {{ action.label }} <small>{{ action.value }}</small>
        </button>
        <a v-else class="command-item" :href="action.href" :target="action.href.startsWith('#') ? undefined : '_blank'"
          rel="noopener noreferrer" @click="dialog?.close()">
          {{ action.label }} <small aria-hidden="true">{{ action.href.startsWith('#') ? '→' : '↗' }}</small>
        </a>
      </template>
      <p v-if="!results.length" role="status">No matching commands</p>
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

.command-search,
.command-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px;
}

.command-search {
  border-bottom: 1px solid var(--border-subtle);
}

.command-search input {
  flex: 1;
  min-width: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  border: none;
  outline-color: var(--accent);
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
.command-item:focus-visible,
.commands:has(input:focus) .command-item:first-child {
  color: var(--accent);
  background: var(--accent-soft);
}
</style>
