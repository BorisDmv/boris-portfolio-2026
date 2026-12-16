let toastTimeoutId: ReturnType<typeof setTimeout> | null = null

export function useClipboardToast() {
  const toastMessage = useState<string>('toast-message', () => 'Copied to clipboard')
  const toastVisible = useState<boolean>('toast-visible', () => false)

  function showToast(message: string) {
    toastMessage.value = message || 'Copied to clipboard'
    toastVisible.value = true
    if (toastTimeoutId) {
      clearTimeout(toastTimeoutId)
    }
    toastTimeoutId = setTimeout(() => {
      toastVisible.value = false
    }, 2300)
  }

  function fallbackCopy(text: string, feedbackMessage: string) {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      showToast(feedbackMessage)
    } catch {
      showToast('Copy unavailable in this browser')
    }
  }

  async function copyText(text: string, feedbackMessage: string) {
    if (!import.meta.client) return
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text)
        showToast(feedbackMessage)
        return
      } catch {
        fallbackCopy(text, feedbackMessage)
        return
      }
    }
    fallbackCopy(text, feedbackMessage)
  }

  return {
    toastMessage,
    toastVisible,
    copyText,
  }
}
