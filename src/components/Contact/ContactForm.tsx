import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { siteConfig } from '../../config/site'
import { cn } from '../../utils/cn'
import { validateContact, type ContactErrors, type ContactValues } from '../../utils/validation'
import { Button } from '../ui/Button'

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'not-configured'

const empty: ContactValues = { name: '', email: '', subject: '', message: '' }

const fields: { name: keyof ContactValues; label: string; type?: string; autoComplete?: string }[] = [
  { name: 'name', label: 'Full Name', autoComplete: 'name' },
  { name: 'email', label: 'Email Address', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject' },
]

const inputCls =
  'w-full rounded-xl border bg-midnight/60 px-4 py-3 text-sm text-white placeholder:text-muted/50 transition-colors focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/30'

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name as keyof ContactValues]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    // Integration point: set siteConfig.contactEndpoint (e.g. Formspree) to enable real delivery.
    if (!siteConfig.contactEndpoint) {
      setStatus('not-configured')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch(siteConfig.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      setStatus('success')
      setValues(empty)
    } catch {
      setStatus('error')
    }
  }

  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
    `${values.message}\n\n— ${values.name} (${values.email})`,
  )}`

  return (
    <form onSubmit={onSubmit} noValidate className="glass space-y-5 rounded-3xl p-6 sm:p-8" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.slice(0, 2).map((f) => (
          <Field key={f.name} {...f} value={values[f.name]} error={errors[f.name]} onChange={onChange} />
        ))}
      </div>
      <Field {...fields[2]} value={values.subject} error={errors.subject} onChange={onChange} />

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={onChange}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          placeholder="Tell me about your project…"
          className={cn(inputCls, 'resize-y', errors.message ? 'border-red-400/70' : 'border-white/10')}
        />
        {errors.message && <FieldError id="message-error" text={errors.message} />}
      </div>

      <Button type="submit" disabled={status === 'submitting'} className="w-full disabled:opacity-60 sm:w-auto">
        {status === 'submitting' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </Button>

      <div aria-live="polite" role="status">
        {status === 'success' && (
          <p className="flex items-start gap-2 rounded-xl bg-cyan/10 p-3 text-sm text-cyan">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" /> Thanks! Your message has been sent.
          </p>
        )}
        {status === 'error' && (
          <p className="flex items-start gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-300">
            <AlertCircle size={18} className="mt-0.5 shrink-0" /> Something went wrong sending your message. Please
            try again or email me directly.
          </p>
        )}
        {status === 'not-configured' && (
          <p className="flex items-start gap-2 rounded-xl bg-electric/10 p-3 text-sm text-muted">
            <Info size={18} className="mt-0.5 shrink-0 text-electric" />
            <span>
              Message delivery isn't set up yet, so nothing was sent.{' '}
              <a href={mailto} className="font-semibold text-cyan underline underline-offset-2">
                Open in your email app
              </a>{' '}
              to send it manually.
            </span>
          </p>
        )}
      </div>
    </form>
  )
}

interface FieldProps {
  name: keyof ContactValues
  label: string
  type?: string
  autoComplete?: string
  value: string
  error?: string
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

function Field({ name, label, type = 'text', autoComplete, value, error, onChange }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(inputCls, error ? 'border-red-400/70' : 'border-white/10')}
      />
      {error && <FieldError id={`${name}-error`} text={error} />}
    </div>
  )
}

function FieldError({ id, text }: { id: string; text: string }) {
  return (
    <p id={id} className="mt-1.5 text-xs text-red-300">
      {text}
    </p>
  )
}
