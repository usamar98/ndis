import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import SectionHeader from './SectionHeader.jsx';
import { contactDetails } from '../data/siteContent.js';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  planType: '',
  service: '',
  message: '',
};

const planTypes = ['Self-managed', 'Plan-managed', 'Agency-managed', 'Not sure yet'];
const services = [
  'Personal Care & Daily Living',
  'Community Participation',
  'Supported Independent Living',
  'Respite / Short-Term Accommodation',
  'Support Coordination',
  'Transport Assistance',
  'Life Skills Development',
  'Other',
];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setStatus('');
  }

  function validate() {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a phone number.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter an email address.';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.planType) nextErrors.planType = 'Please select an NDIS plan type.';
    if (!form.service) nextErrors.service = 'Please select a service.';
    if (!form.message.trim()) nextErrors.message = 'Please add a short message.';

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setStatus('Form preview validated. No enquiry was sent.');
    }
  }

  return (
    <section id="contact" className="bg-ink py-16 text-cloud md:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <SectionHeader
            eyebrow="Contact"
            title="Request a free consultation"
            description="Use this premium contact flow to collect the right details before a participant, family member, coordinator, or plan manager speaks with your team."
            tone="dark"
          />
          <div className="grid gap-3">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              return (
                <div key={detail.label} className="flex items-start gap-3 rounded-lg border border-cloud/15 bg-cloud/10 px-4 py-4">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-aqua-100" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-cloud/60">{detail.label}</p>
                    <p className="mt-1 text-sm font-extrabold leading-6 text-cloud">{detail.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="rounded-lg border border-aqua-100 bg-cloud p-5 text-ink shadow-soft md:p-7">
          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Full Name"
              name="name"
              value={form.name}
              onChange={updateField}
              placeholder="Participant or contact person"
              error={errors.name}
            />
            <Field
              label="Phone Number"
              name="phone"
              value={form.phone}
              onChange={updateField}
              placeholder="0400 000 000"
              error={errors.phone}
            />
            <Field
              label="Email"
              name="email"
              value={form.email}
              onChange={updateField}
              placeholder="name@example.com.au"
              error={errors.email}
            />
            <SelectField
              label="NDIS Plan Type"
              name="planType"
              value={form.planType}
              onChange={updateField}
              options={planTypes}
              placeholder="Select plan type"
              error={errors.planType}
            />
            <div className="md:col-span-2">
              <SelectField
                label="Service Needed"
                name="service"
                value={form.service}
                onChange={updateField}
                options={services}
                placeholder="Select service"
                error={errors.service}
              />
            </div>
            <div className="md:col-span-2">
              <label className="grid gap-2 text-sm font-extrabold text-ink">
                Message
                <textarea
                  className="field min-h-36 resize-y"
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  placeholder="Tell us about goals, preferred days, location, or support needs."
                />
              </label>
              {errors.message && <p className="mt-2 text-sm font-semibold text-red-700">{errors.message}</p>}
            </div>
          </div>

          {status && (
            <p className="mt-5 flex items-center gap-2 rounded-lg bg-aqua-50 px-4 py-3 text-sm font-bold text-aqua-700" aria-live="polite">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {status}
            </p>
          )}

          <button
            type="submit"
            className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-extrabold text-cloud shadow-card transition duration-300 hover:bg-harbour-700 active:translate-y-px sm:w-auto"
          >
            Request Free Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, placeholder, error }) {
  return (
    <div>
      <label className="grid gap-2 text-sm font-extrabold text-ink">
        {label}
        <input className="field" name={name} value={value} onChange={onChange} placeholder={placeholder} />
      </label>
      {error && <p className="mt-2 text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}

function SelectField({ label, name, value, onChange, options, placeholder, error }) {
  return (
    <div>
      <label className="grid gap-2 text-sm font-extrabold text-ink">
        {label}
        <select className="field" name={name} value={value} onChange={onChange}>
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      {error && <p className="mt-2 text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}
