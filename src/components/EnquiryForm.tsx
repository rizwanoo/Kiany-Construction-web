import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Mail, Upload, X } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';

interface EnquiryFormProps {
  defaultService?: 'Remodeling' | 'Handyman Services' | 'Remodeling & Handyman';
}

interface PhotoPreview {
  file: File;
  previewUrl: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  defaultService = 'Remodeling',
}) => {
  const [csrfToken, setCsrfToken] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [serviceCategory, setServiceCategory] = useState<
    'Remodeling' | 'Handyman Services' | 'Remodeling & Handyman'
  >(defaultService);
  const [projectType, setProjectType] = useState('Kitchen Remodeling');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // honeypot
  const [photos, setPhotos] = useState<PhotoPreview[]>([]);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusKind, setStatusKind] = useState<'success' | 'smtp-fallback' | 'error' | null>(null);

  useEffect(() => {
    setServiceCategory(defaultService);
    if (defaultService === 'Handyman Services') {
      setProjectType('Finish Carpentry & Doors');
    }
  }, [defaultService]);

  useEffect(() => {
    let active = true;
    fetch('/api/csrf-token')
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.csrfToken) {
          setCsrfToken(data.csrfToken);
        }
      })
      .catch(() => {
        // Handled on submit if missing
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const projectTypeOptions =
    serviceCategory === 'Handyman Services'
      ? [
          'Finish Carpentry & Doors',
          'Drywall Patching & Interior Painting',
          'Cabinet Hardware & Mounting',
          'Home Improvement Punch List',
          'Other Handyman Project',
        ]
      : serviceCategory === 'Remodeling & Handyman'
        ? [
            'Multi-Room Remodel & Punch List',
            'Kitchen Refresh & Carpentry',
            'Bathroom Upgrade & Repairs',
            'Full Interior Transformation',
          ]
        : [
            'Kitchen Remodeling',
            'Bathroom Renovation',
            'Interior Remodeling & Built-Ins',
            'Flooring & Finish Trim Upgrade',
            'Full Home Transformation',
          ];

  const handlePhotoSelection = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (!selected.length) return;

    const validMime = new Set(['image/jpeg', 'image/png', 'image/webp']);
    const nextErrors: Record<string, string> = { ...fieldErrors };
    delete nextErrors.photos;

    const accepted: PhotoPreview[] = [];
    for (const file of selected) {
      if (!validMime.has(file.type)) {
        nextErrors.photos = 'Only JPG, PNG, and WebP photos are accepted.';
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        nextErrors.photos = 'Each photo must be 5MB or smaller.';
        continue;
      }
      if (photos.length + accepted.length >= 5) {
        nextErrors.photos = 'Up to 5 project photos may be attached.';
        break;
      }
      accepted.push({
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    setFieldErrors(nextErrors);
    if (accepted.length > 0) {
      setPhotos((prev) => [...prev, ...accepted]);
    }
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const validateClientSide = () => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (location.trim().length < 2) {
      errs.location = 'Please enter your Orange County city or neighborhood.';
    }
    if (description.trim().length < 15) {
      errs.description = 'Please describe your project scope (minimum 15 characters).';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Enquiry: ${serviceCategory} — ${projectType} (${location || 'Orange County'})`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${fullName}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Project Location: ${location}`,
        `Service: ${serviceCategory}`,
        `Project Type: ${projectType}`,
        `Approximate Budget: ${budget || 'Not specified'}`,
        '',
        'Project Description:',
        description,
      ].join('\n')
    );
    return `mailto:${BRAND_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setStatusKind(null);

    if (!validateClientSide()) {
      setStatusKind('error');
      setStatusMessage('Please review the highlighted fields before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      let tokenToUse = csrfToken;
      if (!tokenToUse) {
        const tokenRes = await fetch('/api/csrf-token');
        const tokenData = await tokenRes.json();
        tokenToUse = tokenData.csrfToken || '';
        setCsrfToken(tokenToUse);
      }

      const formData = new FormData();
      formData.append('csrfToken', tokenToUse);
      formData.append('fullName', fullName.trim());
      formData.append('phone', phone.trim());
      formData.append('email', email.trim());
      formData.append('location', location.trim());
      formData.append('serviceCategory', serviceCategory);
      formData.append('projectType', projectType);
      formData.append('budget', budget.trim());
      formData.append('description', description.trim());
      formData.append('companyWebsite', companyWebsite);
      photos.forEach((p) => {
        formData.append('photos', p.file);
      });

      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'X-CSRF-Token': tokenToUse,
        },
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.delivered) {
        setStatusKind('success');
        setStatusMessage(result.message);
        setFullName('');
        setPhone('');
        setEmail('');
        setLocation('');
        setBudget('');
        setDescription('');
        photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
        setPhotos([]);
        setFieldErrors({});
      } else if (result.smtpNotConfigured) {
        setStatusKind('smtp-fallback');
        setStatusMessage(result.message);
      } else {
        setStatusKind('error');
        setStatusMessage(result.message || 'Unable to submit your enquiry right now.');
        if (result.errors) {
          setFieldErrors(result.errors);
        }
      }
    } catch {
      setStatusKind('error');
      setStatusMessage(
        `A network error occurred while submitting. You can also reach us directly at ${BRAND_INFO.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-white p-6 sm:p-9 lg:p-10 shadow-[0_20px_50px_rgba(41,52,58,0.08)] border border-[#29343A]/8 space-y-6"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this blank</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-[#28353B] mb-2">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jordan Alvarez"
            className="w-full rounded-xl border border-[#B5B9BB]/60 bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#28353B] focus:outline-none focus:ring-2 focus:ring-[#147F80] focus:border-transparent"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs font-semibold text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#28353B] mb-2">
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(949) 555-0192"
            className="w-full rounded-xl border border-[#B5B9BB]/60 bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#28353B] focus:outline-none focus:ring-2 focus:ring-[#147F80] focus:border-transparent"
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs font-semibold text-red-700">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#28353B] mb-2">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#B5B9BB]/60 bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#28353B] focus:outline-none focus:ring-2 focus:ring-[#147F80] focus:border-transparent"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs font-semibold text-red-700">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="location" className="block text-xs font-bold uppercase tracking-wider text-[#28353B] mb-2">
            Project Location (Orange County) *
          </label>
          <input
            id="location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Irvine, Newport Beach, Costa Mesa..."
            className="w-full rounded-xl border border-[#B5B9BB]/60 bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#28353B] focus:outline-none focus:ring-2 focus:ring-[#147F80] focus:border-transparent"
          />
          {fieldErrors.location && (
            <p className="mt-1.5 text-xs font-semibold text-red-700">{fieldErrors.location}</p>
          )}
        </div>
      </div>

      {/* Service Selection */}
      <div>
        <span className="block text-xs font-bold uppercase tracking-wider text-[#28353B] mb-2.5">
          Service Needed *
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {(['Remodeling', 'Handyman Services', 'Remodeling & Handyman'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setServiceCategory(option);
                if (option === 'Handyman Services') {
                  setProjectType('Finish Carpentry & Doors');
                } else if (option === 'Remodeling') {
                  setProjectType('Kitchen Remodeling');
                } else {
                  setProjectType('Multi-Room Remodel & Punch List');
                }
              }}
              className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                serviceCategory === option
                  ? 'bg-[#105C61] text-white border-[#105C61] shadow-sm'
                  : 'bg-[#FAF8F2] text-[#28353B] border-[#B5B9BB]/50 hover:border-[#147F80]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="projectType" className="block text-xs font-bold uppercase tracking-wider text-[#28353B] mb-2">
            Project Type *
          </label>
          <select
            id="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full rounded-xl border border-[#B5B9BB]/60 bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#28353B] focus:outline-none focus:ring-2 focus:ring-[#147F80] focus:border-transparent"
          >
            {projectTypeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budget" className="block text-xs font-bold uppercase tracking-wider text-[#28353B] mb-2">
            Approximate Project Budget (Optional)
          </label>
          <select
            id="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-[#B5B9BB]/60 bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#28353B] focus:outline-none focus:ring-2 focus:ring-[#147F80] focus:border-transparent"
          >
            <option value="">Prefer to discuss during consultation</option>
            <option value="Under $2,500">Under $2,500</option>
            <option value="$2,500 – $10,000">$2,500 – $10,000</option>
            <option value="$10,000 – $35,000">$10,000 – $35,000</option>
            <option value="$35,000+">$35,000+</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-xs font-bold uppercase tracking-wider text-[#28353B] mb-2">
          Project Description *
        </label>
        <textarea
          id="description"
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about the rooms, improvements, or handyman tasks you are planning, along with your preferred timeframe."
          className="w-full rounded-xl border border-[#B5B9BB]/60 bg-[#FAF8F2]/60 px-4 py-3 text-sm text-[#28353B] focus:outline-none focus:ring-2 focus:ring-[#147F80] focus:border-transparent"
        />
        {fieldErrors.description && (
          <p className="mt-1.5 text-xs font-semibold text-red-700">{fieldErrors.description}</p>
        )}
      </div>

      {/* Optional Project Photographs */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#28353B] mb-2">
          Optional Project Photographs (Up to 5 · JPG, PNG, WebP)
        </label>
        <label className="flex flex-col sm:flex-row items-center justify-center gap-3 rounded-2xl border border-dashed border-[#147F80]/50 bg-[#EDF2F3]/50 hover:bg-[#EDF2F3] px-5 py-5 cursor-pointer transition-colors">
          <Upload className="w-5 h-5 text-[#105C61]" />
          <span className="text-sm font-semibold text-[#28353B]">
            Click to attach photos of your current space
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handlePhotoSelection}
            className="sr-only"
          />
        </label>
        {fieldErrors.photos && (
          <p className="mt-1.5 text-xs font-semibold text-red-700">{fieldErrors.photos}</p>
        )}

        {photos.length > 0 && (
          <div className="mt-3 grid grid-cols-3 sm:grid-cols-5 gap-3">
            {photos.map((photo, idx) => (
              <div
                key={photo.previewUrl}
                className="relative aspect-square rounded-xl overflow-hidden border border-[#29343A]/15"
              >
                <img
                  src={photo.previewUrl}
                  alt={`Uploaded project reference ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(idx)}
                  aria-label={`Remove photo ${idx + 1}`}
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#29343A]/85 text-white flex items-center justify-center hover:bg-red-700 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Status Messages (Strict honesty — never fake success) */}
      {statusMessage && statusKind === 'success' && (
        <div
          role="status"
          className="rounded-2xl bg-[#EDF2F3] border border-[#147F80]/35 p-4 flex items-start gap-3 text-[#105C61]"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm font-semibold">{statusMessage}</p>
        </div>
      )}

      {statusMessage && statusKind === 'smtp-fallback' && (
        <div
          role="alert"
          className="rounded-2xl bg-[#FAF8F2] border border-[#F1D329] p-5 space-y-3 text-[#28353B]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#105C61] shrink-0 mt-0.5" />
            <p className="text-sm font-semibold">{statusMessage}</p>
          </div>
          <a
            href={buildMailtoHref()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#105C61] hover:bg-[#147F80] text-white text-xs font-bold uppercase tracking-wide transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Open Pre-Filled Email to {BRAND_INFO.email}</span>
          </a>
        </div>
      )}

      {statusMessage && statusKind === 'error' && (
        <div
          role="alert"
          className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-red-900"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
          <p className="text-sm font-semibold">{statusMessage}</p>
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#F1D329] hover:bg-[#ffe142] disabled:opacity-60 text-[#29343A] font-extrabold text-sm uppercase tracking-wide shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>{submitting ? 'Sending Project Enquiry...' : 'Get Your Project Estimate'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-xs text-[#28353B]/70">
          Direct email: <a href={`mailto:${BRAND_INFO.email}`} className="font-semibold text-[#105C61] underline">{BRAND_INFO.email}</a>
        </p>
      </div>
    </form>
  );
};
