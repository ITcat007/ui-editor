import type { UIEl, ButtonEl, ContainerEl, TextEl } from '../types/ui'

export function isButtonEl(el: UIEl): el is ButtonEl {
    return el.type === 'button'
}

export function isContainerEl(el: UIEl): el is ContainerEl {
    return el.type === 'container'
}

export function isTextEl(el: UIEl): el is TextEl {
    return el.type === 'text'
}