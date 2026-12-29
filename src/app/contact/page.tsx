'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { EnvelopeIcon, PhoneIcon, MapPinIcon, ClockIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

const officeLocations = [
  {
    city: 'Main Office - Kigali',
    address: 'KG 123 Street',
    region: 'Kigali, Rwanda',
    country: 'Rwanda',
    phone: '+250788301363',
    email: 'mbabamik1900@gmail.com',
    hours: 'Mon-Fri: 8:00 AM - 6:00 PM',
    social: {
      instagram: 'getum_supply'
    }
  },
  {
    city: 'Project Office - Kigali',
    address: 'KG 456 Avenue',
    region: 'Kigali, Rwanda',
    country: 'Rwanda',
    phone: '+250788301363',
    email: 'eumuhoza@gmail.com',
    hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
    social: {
      instagram: 'getum_supply'
    }
  }
];

const projectTypes = [
  { value: 'residential', label: 'Residential Construction' },
  { value: 'commercial', label: 'Commercial Project' },
  { value: 'renovation', label: 'Renovation' },
  { value: 'stoneCrushing', label: 'Stone Crushing Project' },
  { value: 'aggregateSupply', label: 'Aggregate Supply' },
  { value: 'other', label: 'Other' },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'residential',
    message: '',
  });
  const [prepared, setPrepared] = useState(false);
  const [formError, setFormError] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  const projectLabel = projectTypes.find((type) => type.value === formData.projectType)?.label ?? formData.projectType;
  const enquiry = [
    `Name: ${formData.name.trim()}`,
    `Email: ${formData.email.trim()}`,
    ...(formData.phone.trim() ? [`Phone: ${formData.phone.trim()}`] : []),
    `Project type: ${projectLabel}`,
    '',
    formData.message.trim(),
  ].join('\n');
  const draftHref = `mailto:${officeLocations[0].email}?subject=${encodeURIComponent('GETUM Supply enquiry')}&body=${encodeURIComponent(enquiry)}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) {
      setFormError('Please enter a name and message that are not blank.');
      const field = e.currentTarget.elements.namedItem(!formData.name.trim() ? 'name' : 'message');
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    setFormError('');
    setCopyStatus('');
    setPrepared(true);
  };

  const handleCopy = async () => {
    if (!navigator.clipboard) {
      setCopyStatus('Copy is unavailable. Select and copy the enquiry text below.');
      return;
    }
    try {
      await navigator.clipboard.writeText(enquiry);
      setCopyStatus('Enquiry copied. It has not been sent.');
    } catch {
      setCopyStatus('Could not copy. Select and copy the enquiry text below.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setPrepared(false);
    setFormError('');
    setCopyStatus('');
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Contact Hero Section */}
      <div className="relative isolate bg-gray-900">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
          <div className="relative px-6 pb-20 pt-24 sm:pt-32 lg:static lg:px-8">
            <div className="mx-auto max-w-xl lg:mx-0 lg:max-w-lg">
              <h2 className="text-3xl font-bold tracking-tight text-white">Get in Touch</h2>
              <p className="mt-6 text-lg leading-8 text-gray-300">
                Ready to start your construction project? Contact us today for a consultation. We&apos;re here to help bring your vision to life.
              </p>
              <dl className="mt-10 space-y-4 text-base leading-7 text-gray-300">
                {officeLocations.map((location) => (
                  <div key={location.city} className="bg-white/5 rounded-lg p-6 mt-6">
                    <h3 className="font-semibold text-white">{location.city}</h3>
                    <div className="mt-4 space-y-3">
                      <div className="flex gap-x-4">
                        <MapPinIcon className="h-6 w-6 flex-none text-gray-400" aria-hidden="true" />
                        <div>
                          <p>{location.address}</p>
                          <p>{location.region}</p>
                          <p>{location.country}</p>
                        </div>
                      </div>
                      <div className="flex gap-x-4">
                        <PhoneIcon className="h-6 w-6 flex-none text-gray-400" aria-hidden="true" />
                        <a className="underline" href={`tel:${location.phone}`}>{location.phone}</a>
                      </div>
                      <div className="flex gap-x-4">
                        <EnvelopeIcon className="h-6 w-6 flex-none text-gray-400" aria-hidden="true" />
                        <a className="underline" href={`mailto:${location.email}`}>{location.email}</a>
                      </div>
                      <div className="flex gap-x-4">
                        <ClockIcon className="h-6 w-6 flex-none text-gray-400" aria-hidden="true" />
                        <p>{location.hours}</p>
                      </div>
                      <div className="flex gap-x-4">
                        <GlobeAltIcon className="h-6 w-6 flex-none text-gray-400" aria-hidden="true" />
                        <p>Instagram: @{location.social.instagram}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="px-6 pb-24 pt-20 sm:pb-32 lg:px-8 lg:py-48">
            <div className="mx-auto max-w-xl lg:mr-0 lg:max-w-lg">
              <p className="mb-8 text-sm leading-6 text-gray-300">
                Prepare an enquiry to open in your email app or copy it. This form does not send messages automatically.
              </p>
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="block text-sm font-semibold leading-6 text-white">
                    Name
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(formError && !formData.name.trim())}
                      aria-describedby={formError && !formData.name.trim() ? 'enquiry-error' : undefined}
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                      required
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-sm font-semibold leading-6 text-white">
                    Email
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                      required
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="phone" className="block text-sm font-semibold leading-6 text-white">
                    Phone number
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="projectType" className="block text-sm font-semibold leading-6 text-white">
                    Project Type
                  </label>
                  <div className="mt-2.5">
                    <select
                      name="projectType"
                      id="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                    >
                      {projectTypes.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}
                    </select>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-sm font-semibold leading-6 text-white">
                    Message
                  </label>
                  <div className="mt-2.5">
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(formError && !formData.message.trim())}
                      aria-describedby={formError && !formData.message.trim() ? 'enquiry-error' : undefined}
                      className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                      required
                    />
                  </div>
                </div>
              </div>
              {formError && <p id="enquiry-error" role="alert" className="mt-6 text-sm font-semibold text-amber-200">{formError}</p>}
              <div className="mt-8">
                <button
                  type="submit"
                  className="min-h-11 bg-[var(--color-gold)] px-5 py-3 text-center text-sm font-bold text-[var(--color-charcoal)] hover:bg-[#f3bb52]"
                >
                  Prepare enquiry
                </button>
              </div>
              {prepared && (
                <div className="mt-8 space-y-4 border-t border-white/20 pt-6">
                  <p className="text-sm leading-6 text-gray-300">
                    Your enquiry is ready, but has not been sent. Open your email app and send it there, or copy the text below.
                  </p>
                  <label htmlFor="prepared-enquiry" className="block text-sm font-semibold text-white">Prepared enquiry</label>
                  <textarea id="prepared-enquiry" readOnly rows={8} value={enquiry} className="block w-full rounded-md bg-white/10 p-3 text-sm leading-6 text-white ring-1 ring-inset ring-white/20" />
                  <div className="flex flex-wrap gap-3">
                    <a href={draftHref} className="inline-flex min-h-11 items-center bg-[var(--color-gold)] px-5 py-3 text-sm font-bold text-[var(--color-charcoal)]">Open email draft</a>
                    <button type="button" onClick={handleCopy} className="min-h-11 border border-white/60 px-5 py-3 text-sm font-bold text-white">Copy enquiry</button>
                  </div>
                  <p role="status" className="text-sm text-gray-300">{copyStatus}</p>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </main>
  );
} 