import { useEffect, useId, useState } from 'react'
import { LANGS } from '../lib/i18n'
import { useA } from '../lib/admin-i18n'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { Button, Icon, Input, Textarea } from '../ui'
import BottomSheet from './BottomSheet'

// Câmp în 3 limbi (ro/ru/en), COLAPSAT: se vede doar un rezumat + ce limbi sunt completate.
// Click: pe mobil se deschide un bottom sheet cu cele 3 câmpuri, pe desktop se extinde pe loc.
// RO e obligatoriu, dar validarea o face formularul (prin `invalid`), pentru că un câmp ascuns nu poate fi validat de browser.
export default function TrInputs({ label, values, onChange, multiline, compact, invalid, placeholder, expanded }: {
  label: string
  values: Record<string, string>
  onChange: (lang: string, v: string) => void
  multiline?: boolean
  compact?: boolean
  invalid?: boolean
  expanded?: boolean // fără colapsare: doar cele 3 câmpuri (ex. când sunt deja într-un bottom sheet)
  placeholder?: (lang: string) => string
}) {
  const a = useA()
  const mobile = useMediaQuery('(max-width: 760px)')
  const [open, setOpen] = useState(false)
  const id = useId()
  useEffect(() => { if (invalid) setOpen(true) }, [invalid]) // câmpul obligatoriu gol: se deschide singur
  const summary = values.ro?.trim() || LANGS.map((l) => values[l]?.trim()).find(Boolean) || ''

  const fields = LANGS.map((l) => {
    const props = {
      placeholder: placeholder ? placeholder(l.toUpperCase()) : `${label} (${l.toUpperCase()})${l === 'ro' ? ' *' : ''}`,
      value: values[l] ?? '',
      'aria-label': `${label} ${l.toUpperCase()}`,
      onChange: (e: any) => onChange(l, e.target.value),
    }
    return (
      <div className="ui-langrow" key={l}>
        <span className="ui-lang">{l.toUpperCase()}</span>
        {multiline ? <Textarea {...props} /> : <Input {...props} />}
      </div>
    )
  })

  if (expanded) return <div className="ui-tr-sheet">{fields}</div>
  return (
    <div className={`ui-tr${compact ? ' ui-tr--compact' : ''}${invalid ? ' ui-tr--invalid' : ''}${open && !mobile ? ' ui-tr--open' : ''}`}>
      <button type="button" className="ui-tr-head" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span className="ui-tr-text">
          <span className="ui-label">{label}{!compact && !multiline && ' *'}</span>
          <span className={`ui-tr-sum${summary ? '' : ' ui-tr-empty'}${multiline ? ' ui-tr-multi' : ''}`}>{summary || a.emptyVal}</span>
        </span>
        <span className="ui-tr-langs" aria-hidden="true">
          {LANGS.map((l) => <span key={l} className={values[l]?.trim() ? 'on' : ''}>{l.toUpperCase()}</span>)}
        </span>
        <Icon name="chevron" size={20} />
      </button>
      {open && !mobile && <div id={id} className="ui-tr-body">{fields}</div>}
      {open && mobile && (
        <BottomSheet title={label} onClose={() => setOpen(false)} footer={<Button block onClick={() => setOpen(false)}>{a.done}</Button>}>
          <div className="ui-tr-sheet">{fields}</div>
        </BottomSheet>
      )}
    </div>
  )
}
