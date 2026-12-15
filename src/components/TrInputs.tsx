import { LANGS } from '../lib/i18n'

// Câmpuri de formular pentru o valoare în ro/ru/en. values: { ro, ru, en }
export default function TrInputs({ label, values, onChange, multiline }: {
  label: string
  values: Record<string, string>
  onChange: (lang: string, v: string) => void
  multiline?: boolean
}) {
  return (
    <fieldset>
      <legend>{label}</legend>
      {LANGS.map((l) => {
        const props = {
          placeholder: `${label} (${l.toUpperCase()})${l === 'ro' ? ' *' : ''}`,
          value: values[l] ?? '',
          required: l === 'ro' && !multiline,
          onChange: (e: any) => onChange(l, e.target.value),
          style: { width: '100%', marginBottom: 4 },
        }
        return multiline ? <textarea key={l} {...props} /> : <input key={l} {...props} />
      })}
    </fieldset>
  )
}
