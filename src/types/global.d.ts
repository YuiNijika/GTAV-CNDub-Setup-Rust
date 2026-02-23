// Global type declarations for auto-imported composables
declare global {
  const useToast: () => {
    add: (options: {
      title: string
      description?: string
      color?: string
      timeout?: number
    }) => void
  }
}

export {}