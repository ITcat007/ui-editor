import { computed } from 'vue'

import { useEditorStore } from '@/stores/editor.store'
import { isButtonEl, isTextEl } from '@/utils/typeGuards'

import type {
  FontFamily, FontWeight, TextColor, TextAlign
} from '../types/ui'

export function useTypographyEditor() {
    const editor = useEditorStore()

    const textColor = computed({
        get(): TextColor {
             const editingEl = editor.selectedEl  
            if (editingEl && isTextEl(editingEl)) {
                return editingEl.props.typography.color
            }
            return 'ffffff'
        },
        set(value: TextColor) {
            const editingEl = editor.selectedEl  
            if (editingEl && isTextEl(editingEl)) {
                editor.updateTextProps(editingEl.id, {
                    typography: {
                        ...editingEl.props.typography,
                        color: value
                    }
                })
            }
        }
    })

    const fontFamily = computed({
        get(): FontFamily {
            const editingEl = editor.selectedEl  
            if (editingEl && isTextEl(editingEl)) {
                return editingEl.props.typography.fontFamily
            }
            return 'Inter'
        },
        set(value: FontFamily) {
            const editingEl = editor.selectedEl  
            if (editingEl && isTextEl(editingEl)) {
                editor.updateTextProps(editingEl.id, {
                    typography: {
                        ...editingEl.props.typography,
                        fontFamily: value
                    }
                })
            }
        }
        
    }) 

    const fontWeight = computed({
        get(): FontWeight {
             const editingEl = editor.selectedEl  
            if (editingEl && isTextEl(editingEl)) {
                return editingEl.props.typography.fontWeight
            }
            return 400
        },
        set(value: FontWeight) {
            const editingEl = editor.selectedEl  
            if (editingEl && isTextEl(editingEl)) {
                editor.updateTextProps(editingEl.id, {
                    typography: {
                        ...editingEl.props.typography,
                        fontWeight: value
                    }
                })
            }
        }
    })

    const textAlign = computed({
        get(): TextAlign {
             const editingEl = editor.selectedEl  
            if (editingEl && isTextEl(editingEl)) {
                return editingEl.props.typography.textAlign
            }
            return 'center'
        },
        set(value: TextAlign) {
            const editingEl = editor.selectedEl  
            if (editingEl && isTextEl(editingEl)) {
                editor.updateTextProps(editingEl.id, {
                    typography: {
                        ...editingEl.props.typography,
                        textAlign: value
                    }
                })
            }
        }
    })

    return {
        fontFamily,
        fontWeight,
        textColor,
        textAlign
    }
}