import { LANGS } from '../lib/i18n'
import { Group, Input, Textarea } from '../ui'

// Câmpuri de formular pentru o valoare în ro/ru/en. values: { ro, ru, en }
export default function TrInputs({ label, values, onChange, multiline }: {
  label: string
  values: Record<string, string>
  onChange: (lang: string, v: string) => void
  multiline?: boolean
}) {
  return (
    <Group legend={label}>
      {LANGS.map((l) => {
        const props = {
          placeholder: `${label} (${l.toUpperCase()})${l === 'ro' ? ' *' : ''}`,
          value: values[l] ?? '',
          required: l === 'ro' && !multiline,
          onChange: (e: any) => onChange(l, e.target.value),
        }
        return (
          <div className="ui-langrow" key={l}>
            <span className="ui-lang">{l.toUpperCase()}</span>
            {multiline ? <Textarea {...props} /> : <Input {...props} />}
          </div>
        )
      })}
    </Group>
  )
}
