import { useState, type FormEvent, type ReactNode } from 'react'
import { AlertCircle, Check, Copy, FileText, Link2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { contact, site } from '../data/profile'
import { Reveal, SectionHeading } from './ui'

type Fields = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = { name: '', email: '', subject: '', message: '' }

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Vui lòng nhập họ tên (ít nhất 2 ký tự).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Email chưa đúng định dạng.'
  if (f.subject.trim().length < 3) e.subject = 'Vui lòng nhập tiêu đề.'
  if (f.message.trim().length < 10) e.message = 'Nội dung cần ít nhất 10 ký tự.'
  return e
}

function buildBody(f: Fields) {
  return `${f.message.trim()}\n\n—\n${f.name.trim()}\n${f.email.trim()}`
}

export default function Contact() {
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'opened' | 'invalid'>('idle')
  const [copied, setCopied] = useState<string>('')

  const set = (k: keyof Fields) => (v: string) => {
    setFields((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate(fields)
    setErrors(e)
    if (Object.keys(e).length) {
      setStatus('invalid')
      return
    }
    // No backend: hand the message to the visitor's own email app.
    const url = `mailto:${site.email}?subject=${encodeURIComponent(fields.subject.trim())}&body=${encodeURIComponent(buildBody(fields))}`
    window.location.href = url
    setStatus('opened')
  }

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(''), 2000)
    } catch {
      setCopied('')
    }
  }

  return (
    <section id="contact" className="section blueprint relative overflow-hidden bg-deep text-white">
      <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SectionHeading dark kicker="Contact" title={contact.heading} />
          <Reveal className="space-y-4 text-[17px] leading-relaxed text-ice/80">
            {contact.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={100} className="mt-8 space-y-3">
            <ContactRow icon={<Mail size={18} />} label="Email" value={site.email} href={`mailto:${site.email}`} onCopy={() => copy(site.email, 'email')} copied={copied === 'email'} />
            <ContactRow icon={<Phone size={18} />} label="Phone" value={site.phone} href={`tel:${site.phoneIntl}`} onCopy={() => copy(site.phone, 'phone')} copied={copied === 'phone'} />
            <ContactRow icon={<MapPin size={18} />} label="Location" value={site.location} />
            {site.socials.map((s) => (
              <ContactRow key={s.url} icon={<Link2 size={18} />} label={s.label} value={s.url.replace(/^https?:\/\/(www\.)?/, '')} href={s.url} external />
            ))}
          </Reveal>

          <Reveal delay={160} className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="btn-primary">
              <Mail size={18} /> Send Me an Email
            </a>
            <a href={site.cvUrl} className="btn-ghost-dark">
              <FileText size={18} /> Download My CV
            </a>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <form noValidate onSubmit={onSubmit} className="rounded-2xl bg-white p-6 text-navy shadow-2xl sm:p-8" aria-describedby="form-note">
            <h3 className="font-display text-xl font-bold">Send a message</h3>
            <p id="form-note" className="mt-1 text-[14px] text-navy/60">
              Form sẽ mở ứng dụng email của bạn với nội dung đã điền sẵn. Website chưa có máy chủ gửi thư, nên thư chỉ được gửi khi bạn bấm Gửi trong ứng dụng email.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field id="cf-name" label="Full Name" value={fields.name} onChange={set('name')} error={errors.name} autoComplete="name" />
              <Field id="cf-email" label="Email" type="email" value={fields.email} onChange={set('email')} error={errors.email} autoComplete="email" />
              <div className="sm:col-span-2">
                <Field id="cf-subject" label="Subject" value={fields.subject} onChange={set('subject')} error={errors.subject} />
              </div>
              <div className="sm:col-span-2">
                <Field id="cf-message" label="Message" multiline value={fields.message} onChange={set('message')} error={errors.message} />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="submit" className="btn bg-navy text-white hover:bg-deep">
                <Send size={17} /> Open in email app
              </button>
              {status === 'opened' && (
                <button type="button" onClick={() => copy(`To: ${site.email}\nSubject: ${fields.subject}\n\n${buildBody(fields)}`, 'msg')} className="btn-outline">
                  {copied === 'msg' ? <Check size={17} /> : <Copy size={17} />} {copied === 'msg' ? 'Copied' : 'Copy message'}
                </button>
              )}
            </div>

            <div role="status" aria-live="polite" className="mt-4 text-[14px]">
              {status === 'invalid' && (
                <p className="flex gap-2 rounded-lg bg-red-50 p-3 text-red-700">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" /> Vui lòng kiểm tra lại các trường được đánh dấu.
                </p>
              )}
              {status === 'opened' && (
                <p className="flex gap-2 rounded-lg bg-ice p-3 text-deep">
                  <Check size={17} className="mt-0.5 shrink-0" />
                  Đã chuyển nội dung sang ứng dụng email. Nếu ứng dụng không mở, hãy bấm “Copy message” và gửi tới {site.email}.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function ContactRow({
  icon,
  label,
  value,
  href,
  onCopy,
  copied,
  external,
}: {
  icon: ReactNode
  label: string
  value: string
  href?: string
  onCopy?: () => void
  copied?: boolean
  external?: boolean
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] text-ice/55">{label}</p>
        {href ? (
          <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="break-all text-[14px] font-semibold text-white hover:text-accent sm:text-base">
            {value}
          </a>
        ) : (
          <p className="font-semibold text-white">{value}</p>
        )}
      </div>
      {onCopy && (
        <button type="button" onClick={onCopy} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ice/70 hover:bg-white/10 hover:text-white" aria-label={`Copy ${label}`}>
          {copied ? <Check size={17} /> : <Copy size={17} />}
        </button>
      )}
    </div>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  multiline,
  autoComplete,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  multiline?: boolean
  autoComplete?: string
}) {
  const cls = `mt-1.5 w-full rounded-xl border bg-paper px-4 py-3 text-[16px] text-navy outline-none transition placeholder:text-navy/35 focus:border-corp focus:bg-white focus:ring-4 focus:ring-corp/15 ${
    error ? 'border-red-400' : 'border-navy/10'
  }`
  return (
    <div>
      <label htmlFor={id} className="text-[14px] font-semibold text-navy">
        {label} <span className="text-red-500">*</span>
      </label>
      {multiline ? (
        <textarea id={id} rows={5} value={value} onChange={(e) => onChange(e.target.value)} className={`${cls} resize-y`} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
      ) : (
        <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} className={cls} autoComplete={autoComplete} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
      )}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-[13px] text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
