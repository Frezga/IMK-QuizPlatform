/**
 * Helper bersama untuk seluruh komponen simulasi interaktif HeuriLab.
 * Menstandarkan pemancaran event @flag-element saat Mode Tandai Elemen aktif
 * serta gaya cincin penanda (selection ring) agar dapat dikustomisasi per tema simulasi.
 */
export function useSimulationFlag(props, emit, options = {}) {
  const {
    ringColor = 'ring-emerald-500',
    hoverRingColor = 'hover:ring-sky-400',
    selectedBg = 'bg-emerald-500/10',
  } = options

  function handleFlagClick(elementId, elementLabel, event) {
    if (!props.isFlagMode) return
    event.stopPropagation()
    const rect = event.currentTarget.getBoundingClientRect()
    emit('flag-element', {
      elementId,
      elementLabel,
      anchorRect: {
        top: rect.top,
        left: rect.left,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
      },
    })
  }

  function flagRingClass(elementId) {
    if (!props.isFlagMode) return ''
    if (props.selectedElementId === elementId) {
      return `ring-2 ${ringColor} ring-offset-2 ${selectedBg} cursor-pointer`
    }
    return `hover:ring-2 ${hoverRingColor} hover:ring-offset-1 cursor-crosshair`
  }

  return {
    handleFlagClick,
    flagRingClass,
  }
}
