import type { ToastType } from '~/types'

export function useToast() {
  const uiStore = useUiStore()

  function show(title: string, type: ToastType = 'info', description?: string): void {
    uiStore.pushToast(title, type, description)
  }

  return {
    toasts: computed(() => uiStore.toasts),
    show,
    success: (title: string, description?: string) => show(title, 'success', description),
    error: (title: string, description?: string) => show(title, 'error', description),
    info: (title: string, description?: string) => show(title, 'info', description),
    warning: (title: string, description?: string) => show(title, 'warning', description),
    dismiss: (id: string) => uiStore.removeToast(id),
  }
}
