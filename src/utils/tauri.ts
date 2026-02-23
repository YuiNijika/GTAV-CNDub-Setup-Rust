import { invoke } from '@tauri-apps/api/core'

export async function tauriInvoke<T = any>(command: string, args?: Record<string, unknown>): Promise<T> {
    try {
        const result = await invoke<T>(command, args)
        return result
    } catch (error) {
        console.error(`Tauri invoke error for command "${command}":`, error)
        throw error
    }
}