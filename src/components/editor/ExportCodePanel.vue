<template>
    <div class="flex flex-col gap-3 p-4 rounded-lg">
        <div class="flex items-center justify-between">
            <h3 class="text-[15px] font-semibold text-white">Export code</h3>
            <span class="text-xs text-gray-400">HTML + CSS</span>
        </div>

        <!-- Tabs -->
        <div class="flex gap-2 border-b border-gray-700">
            <button
                type="button"
                @click="activeTab = 'html'; copied = null; copyError = false"
                :class="[
                'px-3 py-2 text-sm transition-colors',
                activeTab === 'html'
                    ? 'border-b-2 border-cyan-600 text-white'
                    : 'text-gray-400 hover:text-white'
                ]"
            >
                HTML
            </button>

            <button
                type="button"
                @click="activeTab = 'css'; copied = null; copyError = false"
                :class="[
                'px-3 py-2 text-sm transition-colors',
                activeTab === 'css'
                    ? 'border-b-2 border-cyan-600 text-white'
                    : 'text-gray-400 hover:text-white'
                ]"
            >
                CSS
            </button>
        </div>

        <!-- Copy active tab -->
        <button
            type="button"
            @click="copyCode(activeTab)"
            class="w-full rounded-md bg-cyan-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500/20 transition-colors"
            >
                {{ copied === activeTab ? 'Copied!' : `Copy ${activeTab.toUpperCase()}` }}
        </button>

        <!-- Copy everything -->
        <button
            type="button"
            @click="copyCode('all')"
            class="w-full rounded-md border border-gray-700 px-4 py-2 text-sm text-slate-200 hover:bg-violet-500/20 transition-colors"
            >
                {{ copied === 'all' ? 'Copied!' : 'Copy HTML + CSS' }}
        </button>

        <p
            v-if="copyError"
            class="text-xs text-red-400"
            >Unable to copy code.
        </p>

        <p
            v-else-if="copied"
            class="text-xs text-emerald-500"
            >Code successfully copied to clipboard.
        </p>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    interface Props {
        html: string
        css: string
    }

    const props = defineProps<Props>()

    const activeTab = ref<'html' | 'css'>('html')
    const copied = ref<'html' | 'css' | 'all' | null>(null)
    const copyError = ref(false)

    async function copyCode(type: 'html' | 'css' | 'all') {
        let code = ''

        if (type === 'html') {
            code = props.html
        } else if (type === 'css') {
            code = props.css
        } else {
            code = `<style>\n${props.css}\n</style>\n\n${props.html}`
        }

        try {
            await navigator.clipboard.writeText(code)
            copied.value = type
            copyError.value = false
        } catch (error) {
            console.error('Failed to copy code:', error)
            copied.value = null
            copyError.value = true
        }
    }
</script>