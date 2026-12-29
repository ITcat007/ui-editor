import type { UIEl } from "@/types/ui"

export interface ElementExportCode {
    html: string
    css: string
}

function escapeHtml (value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
}

//get css-class for an element
function getExportClass(id: string, type: UIEl['type']): string {
    const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '-')
    return `ui-export-${type}-${safeId}`
}

export function generateElementCode(el: UIEl): ElementExportCode {
    const className = getExportClass(el.id, el.type)

    switch(el.type) {
        case 'button': {
            const { width, height, borderRadius, gradientFrom, gradientTo, text } = el.props

            return {
                html: `<button type="button" class="${className}">${escapeHtml(text)}</button>`,
                css: `.${className} {
                    box-sizing: border-box;
                    display: inline-flex;
                    justify-content: center;
                    align-items: center;                    
                    width: ${width}px;
                    height: ${height}px;
                    padding: 0;
                    border: none;
                    border-radius: ${borderRadius}px;
                    background: linear-gradient(90deg, ${gradientFrom}, ${gradientTo});
                    cursor: pointer;
                }`
            }
        }

        case 'container': {
            const {width, height, borderRadius, padding, background, flexDirection, justifyContent, alignItems, gap} = el.props

            return {
                html: `<div class="${className}"></div>`,
                css: `.${className} {
                    box-sizing: border-box;
                    display: flex;
                    width: ${width}px;
                    height: ${height}px;
                    border-radius: ${borderRadius}px;
                    padding: ${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px;
                    background: ${background};
                    flex-direction: ${flexDirection};
                    justify-content: ${justifyContent};
                    align-items: ${alignItems};
                    gap: ${gap}px;
                }`
            }
        }

        case 'text': {
            const { text, width, height, typography } = el.props
            const textClass = `${className}-content`

            return {
                html: `<div class="${className}"><div class="${textClass}">${escapeHtml(text)}</div></div>`,
                css: `.${className} {
                    box-sizing: border-box;
                    width: ${width}px;
                    height: ${height}px;
                }
                .${textClass} {
                    box-sizing: border-box;
                    width: 100%;
                    height: 100%;
                    font-family: ${JSON.stringify(typography.fontFamily)};
                    font-size: ${typography.fontSize}px;
                    font-weight: ${typography.fontWeight};
                    font-style: ${typography.fontStyle};
                    color: ${typography.color};
                    text-align: ${typography.textAlign};
                }`
            }
        }
    }
}