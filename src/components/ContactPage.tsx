import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { LocationMapCard } from './LocationMapCard';
import { trackEvent } from '../utils/analytics';

type FieldKey = 'name' | 'phone' | 'email' | 'company' | 'message';
type RequiredFieldKey = 'name' | 'email' | 'company';

type FormValues = Record<FieldKey, string>;

type FormErrors = Partial<Record<RequiredFieldKey, string>>;

type FieldConfig = {
  key: FieldKey;
  id: string;
  labelEn: string;
  labelPt: string;
  placeholderEn: string;
  placeholderPt: string;
  required: boolean;
  type: 'text' | 'tel' | 'email' | 'textarea';
  autoComplete?: string;
};

const FIELD_CONFIGS: FieldConfig[] = [
  {
    key: 'name',
    id: 'contact-name',
    labelEn: 'Name',
    labelPt: 'Nome',
    placeholderEn: 'Your full name',
    placeholderPt: 'O seu nome completo',
    required: true,
    type: 'text',
    autoComplete: 'name',
  },
  {
    key: 'phone',
    id: 'contact-phone',
    labelEn: 'Phone Number',
    labelPt: 'Número de Telefone',
    placeholderEn: '+351 912 345 678',
    placeholderPt: '+351 912 345 678',
    required: false,
    type: 'tel',
    autoComplete: 'tel',
  },
  {
    key: 'email',
    id: 'contact-email',
    labelEn: 'Email',
    labelPt: 'Email',
    placeholderEn: 'name@company.com',
    placeholderPt: 'nome@empresa.pt',
    required: true,
    type: 'email',
    autoComplete: 'email',
  },
  {
    key: 'company',
    id: 'contact-company',
    labelEn: 'Company Name',
    labelPt: 'Nome da Empresa',
    placeholderEn: 'Your company name',
    placeholderPt: 'Nome da sua empresa',
    required: true,
    type: 'text',
    autoComplete: 'organization',
  },
  {
    key: 'message',
    id: 'contact-message',
    labelEn: 'Message',
    labelPt: 'Mensagem',
    placeholderEn: 'Tell us about your project, goals, or inquiry...',
    placeholderPt: 'Conte-nos sobre o seu desafio, objetivos ou pedido...',
    required: false,
    type: 'textarea',
  },
];

const FIELD_ORDER: FieldKey[] = FIELD_CONFIGS.map((field) => field.key);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONTACT_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzIr4qNOoJ1J7Q1LBC5_GyUZlhgpsnzkA225gZqy69RIHT_yFdAj07ViXofnMA8CcnG/exec';

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  email: '',
  company: '',
  message: '',
};

export function ContactPage() {
  const { lang } = useLanguage();
  const isPt = lang === 'pt';

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [activeField, setActiveField] = useState<FieldKey | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const inputRefs = useRef<Partial<Record<FieldKey, HTMLInputElement | HTMLTextAreaElement | null>>>(
    {}
  );
  const submitButtonRef = useRef<HTMLButtonElement | null>(null);
  const submittingRef = useRef(false);

  const validate = (nextValues: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = nextValues.name.trim();
    const trimmedEmail = nextValues.email.trim();
    const trimmedCompany = nextValues.company.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = isPt
        ? 'Por favor, indique o seu nome.'
        : 'Please enter your name.';
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = isPt
        ? 'Por favor, indique um endereço de email válido.'
        : 'Please enter a valid email address.';
    }
    if (trimmedCompany.length < 2) {
      nextErrors.company = isPt
        ? 'Por favor, indique o nome da sua empresa.'
        : 'Please enter your company name.';
    }
    return nextErrors;
  };

  const openField = (field: FieldKey) => {
    setActiveField(field);
    const el = inputRefs.current[field];
    if (el) {
      el.focus();
      requestAnimationFrame(() => {
        if (document.activeElement !== el) {
          el.focus();
        }
      });
    }
  };

  const handleChange = (field: FieldKey, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (submitError) {
      setSubmitError(null);
    }
    if ((field === 'name' || field === 'email' || field === 'company') && errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const submitForm = async (currentValues: FormValues) => {
    if (submittingRef.current) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);
    setErrors({});
    setActiveField(null);

    try {
      const response = await fetch(CONTACT_SCRIPT_URL, {
        method: 'POST',
        redirect: 'follow',
        credentials: 'omit',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: currentValues.name.trim(),
          phone: currentValues.phone.trim(),
          email: currentValues.email.trim(),
          company: currentValues.company.trim(),
          message: currentValues.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const rawText = await response.text();
      if (rawText) {
        try {
          const parsed = JSON.parse(rawText) as {
            ok?: boolean;
            success?: boolean;
            status?: string;
            result?: string;
          };
          if (
            parsed.ok === false ||
            parsed.success === false ||
            parsed.status === 'error' ||
            parsed.result === 'error'
          ) {
            throw new Error('Submission rejected by script');
          }
        } catch (parseErr) {
          if (parseErr instanceof Error && parseErr.message === 'Submission rejected by script') {
            throw parseErr;
          }
          // Non-JSON 2xx response from Apps Script is treated as success
        }
      }

      trackEvent('contact_form_submit');
      setSubmittedName(currentValues.name.trim());
      setValues(INITIAL_VALUES);
    } catch {
      setSubmitError(
        isPt
          ? 'Não foi possível enviar a sua mensagem neste momento. Por favor, tente novamente.'
          : "We couldn't send your message right now. Please try again in a moment."
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const advanceFromField = (field: FieldKey) => {
    const currentIndex = FIELD_ORDER.indexOf(field);
    const nextField = FIELD_ORDER[currentIndex + 1];

    if (nextField) {
      openField(nextField);
      return;
    }

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length === 0) {
      void submitForm(values);
      return;
    }

    setActiveField(null);
    requestAnimationFrame(() => {
      submitButtonRef.current?.focus();
    });
  };

  const handleFieldKeyDown = (
    field: FieldKey,
    e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setActiveField(null);
      return;
    }

    if (e.key === 'Enter') {
      if (field === 'message' && e.shiftKey) {
        return;
      }
      e.preventDefault();
      advanceFromField(field);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = (['name', 'email', 'company'] as RequiredFieldKey[]).find(
        (key) => Boolean(nextErrors[key])
      );
      if (firstInvalid) {
        openField(firstInvalid);
      }
      return;
    }

    void submitForm(values);
  };

  const getFieldError = (field: FieldKey): string | undefined => {
    if (field === 'name' || field === 'email' || field === 'company') {
      return errors[field];
    }
    return undefined;
  };

  return (
    <main id="contact" className="flex-1 bg-[#F2F6F8] text-[#053B5A]">
      {/* Editorial Header Banner matching About Us CCL navy hero */}
      <header className="bg-[#053B5A] text-white text-center px-6 py-6 sm:py-8">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#2DD4BF]">
            {isPt ? 'Contacte-nos' : 'Contact Us'}
          </p>
          <h1
            className="mt-2.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {isPt ? 'Fale Connosco' : 'Get in Touch'}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-white/80 leading-relaxed max-w-lg mx-auto text-balance">
            {isPt
              ? 'Tem um projeto em mente ou quer saber mais sobre a CCL? Envie-nos uma mensagem.'
              : 'Have a project in mind? Send us a message.'}
          </p>
        </div>
      </header>

      <section
        aria-label={isPt ? 'Formulário de contacto e localização' : 'Contact form and location'}
        className="max-w-5xl mx-auto px-5 sm:px-6 py-7 sm:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: Contact Form Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-6 sm:p-8 shadow-[0_18px_48px_-14px_rgba(5,59,90,0.14)]">
            {submittedName ? (
              <div role="status" aria-live="polite" className="py-6 sm:py-8 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#0D9488]/12 text-[#0D9488] flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h2
                  className="mt-4 text-xl sm:text-2xl font-bold tracking-tight text-[#053B5A]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {isPt ? 'Mensagem Enviada' : 'Message Sent'}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-md mx-auto">
                  {isPt
                    ? `Obrigado, ${submittedName}. Recebemos a sua mensagem e a nossa equipa entrará em contacto brevemente.`
                    : `Thank you, ${submittedName}. We have received your message and our team will get back to you shortly.`}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedName(null)}
                  className="mt-6 inline-flex items-center justify-center min-h-[44px] px-7 py-2.5 rounded-full bg-[#053B5A] text-white text-sm font-semibold tracking-wide hover:bg-[#0D9488] active:scale-[0.98] transition-all shadow-[0_8px_24px_-6px_rgba(5,59,90,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2"
                >
                  {isPt ? 'Enviar outra mensagem' : 'Send another message'}
                </button>
              </div>
            ) : (
              <>
                <h2
                  className="text-xl sm:text-2xl font-bold tracking-tight text-[#053B5A]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {isPt ? 'Envie-nos uma mensagem' : 'Send us a message'}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {isPt
                    ? 'Preencha o formulário abaixo e responderemos com a maior brevidade possível.'
                    : 'Fill out the form below and we will get back to you as soon as possible.'}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-3.5">
                  {FIELD_CONFIGS.map((field) => {
                    const isOpen = activeField === field.key;
                    const value = values[field.key];
                    const trimmedValue = value.trim();
                    const isFilled = trimmedValue.length > 0;
                    const error = getFieldError(field.key);
                    const label = isPt ? field.labelPt : field.labelEn;
                    const placeholder = isPt ? field.placeholderPt : field.placeholderEn;
                    const isLastField = field.key === 'message';
                    const previewText =
                      field.key === 'message'
                        ? trimmedValue.replace(/\s+/g, ' ')
                        : trimmedValue;

                    return (
                      <div key={field.key}>
                        <div
                          className={`rounded-xl border transition-all duration-200 ${
                            isOpen
                              ? error
                                ? 'bg-white border-rose-500 ring-2 ring-rose-500/15 shadow-[0_12px_30px_-10px_rgba(5,59,90,0.14)]'
                                : 'bg-white border-[#0D9488] ring-2 ring-[#0D9488]/15 shadow-[0_12px_30px_-10px_rgba(5,59,90,0.16)]'
                              : error
                                ? 'bg-rose-50/40 border-rose-400 hover:border-rose-500'
                                : isFilled
                                  ? 'bg-white border-[#0D9488]/35 hover:border-[#0D9488]/70 shadow-[0_4px_16px_-6px_rgba(5,59,90,0.1)]'
                                  : 'bg-[#F2F6F8]/75 border-slate-200/90 hover:bg-[#F2F6F8] hover:border-[#053B5A]/30 shadow-[0_2px_10px_-4px_rgba(5,59,90,0.06)]'
                          }`}
                        >
                          {/* Click-to-reveal trigger button */}
                          <button
                            type="button"
                            onClick={() => (isOpen ? setActiveField(null) : openField(field.key))}
                            aria-expanded={isOpen}
                            aria-controls={`${field.id}-panel`}
                            className={`group w-full flex items-center justify-between gap-3 text-left px-4 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-inset rounded-xl ${
                              isOpen ? 'pt-3.5 pb-2' : 'py-3.5 min-h-[56px]'
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0 flex-1">
                              {/* Status indicator icon */}
                              <span
                                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                                  isFilled && !error
                                    ? 'bg-[#0D9488]/12 text-[#0D9488]'
                                    : isOpen
                                      ? 'bg-[#053B5A] text-white'
                                      : error
                                        ? 'bg-rose-100 text-rose-600'
                                        : 'bg-white text-[#053B5A]/70 shadow-[0_1px_4px_rgba(5,59,90,0.08)]'
                                }`}
                                aria-hidden="true"
                              >
                                {isFilled && !error ? (
                                  <svg
                                    className="w-3.5 h-3.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                ) : (
                                  <span className="text-[11px] font-bold leading-none">
                                    {FIELD_ORDER.indexOf(field.key) + 1}
                                  </span>
                                )}
                              </span>

                              {/* Field title + filled answer preview when collapsed */}
                              <span className="min-w-0 flex-1">
                                <span
                                  className={`block transition-all ${
                                    !isOpen && isFilled
                                      ? 'text-[11px] font-semibold uppercase tracking-wider text-slate-400'
                                      : 'text-sm font-semibold text-[#053B5A]'
                                  }`}
                                >
                                  {label}
                                  {field.required && (
                                    <span className="text-[#0D9488] ml-0.5" aria-hidden="true">
                                      *
                                    </span>
                                  )}
                                </span>
                                {!isOpen && isFilled && (
                                  <span className="mt-0.5 block text-sm font-medium text-[#053B5A] truncate">
                                    {previewText}
                                  </span>
                                )}
                              </span>
                            </span>

                            {/* Right-side action affordance */}
                            <span className="shrink-0 flex items-center">
                              {isOpen ? (
                                <span className="text-[11px] font-semibold text-[#0D9488] tracking-wide">
                                  {isPt ? 'A editar' : 'Editing'}
                                </span>
                              ) : isFilled ? (
                                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 group-hover:text-[#0D9488] transition-colors">
                                  <svg
                                    className="w-3.5 h-3.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                  >
                                    <path d="M12 20h9" />
                                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                                  </svg>
                                  <span className="hidden sm:inline">
                                    {isPt ? 'Editar' : 'Edit'}
                                  </span>
                                </span>
                              ) : (
                                <span
                                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#053B5A]/45 group-hover:text-[#0D9488] group-hover:bg-white/80 transition-colors"
                                  aria-hidden="true"
                                >
                                  <svg
                                    className="w-4 h-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <line x1="12" y1="5" x2="12" y2="19" />
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                  </svg>
                                </span>
                              )}
                            </span>
                          </button>

                          {/* Smooth collapsible input space */}
                          <div
                            id={`${field.id}-panel`}
                            aria-hidden={!isOpen}
                            className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                              isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                            }`}
                          >
                            <div className="overflow-hidden">
                              <div className="px-4 pb-4 pt-1">
                                <label htmlFor={field.id} className="sr-only">
                                  {label}
                                </label>
                                {field.type === 'textarea' ? (
                                  <textarea
                                    ref={(el) => {
                                      inputRefs.current[field.key] = el;
                                    }}
                                    id={field.id}
                                    name={field.key}
                                    rows={4}
                                    tabIndex={isOpen ? 0 : -1}
                                    enterKeyHint="done"
                                    value={value}
                                    onChange={(e) => handleChange(field.key, e.target.value)}
                                    onKeyDown={(e) => handleFieldKeyDown(field.key, e)}
                                    placeholder={placeholder}
                                    className="w-full rounded-xl bg-[#F2F6F8]/60 px-3.5 py-2.5 text-sm text-[#053B5A] placeholder:text-slate-400 border border-slate-200 transition-colors resize-y focus:outline-none focus:bg-white focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/25"
                                  />
                                ) : (
                                  <input
                                    ref={(el) => {
                                      inputRefs.current[field.key] = el;
                                    }}
                                    id={field.id}
                                    name={field.key}
                                    type={field.type}
                                    required={field.required}
                                    autoComplete={field.autoComplete}
                                    tabIndex={isOpen ? 0 : -1}
                                    enterKeyHint="next"
                                    value={value}
                                    onChange={(e) => handleChange(field.key, e.target.value)}
                                    onKeyDown={(e) => handleFieldKeyDown(field.key, e)}
                                    placeholder={placeholder}
                                    aria-invalid={Boolean(error)}
                                    aria-describedby={error ? `${field.id}-error` : undefined}
                                    className={`w-full rounded-xl bg-[#F2F6F8]/60 px-3.5 py-2.5 text-sm text-[#053B5A] placeholder:text-slate-400 border transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0D9488]/25 ${
                                      error
                                        ? 'border-rose-500 focus:border-rose-500'
                                        : 'border-slate-200 focus:border-[#0D9488]'
                                    }`}
                                  />
                                )}

                                <div className="mt-2.5 flex items-center justify-between gap-3">
                                  <span className="text-[11px] text-slate-400">
                                    {isLastField
                                      ? isPt
                                        ? 'Shift + Enter para nova linha · Enter para concluir'
                                        : 'Shift + Enter for new line · Enter to finish'
                                      : isPt
                                        ? 'Prima Enter para avançar'
                                        : 'Press Enter to continue'}
                                  </span>
                                  <button
                                    type="button"
                                    tabIndex={isOpen ? 0 : -1}
                                    onClick={() => advanceFromField(field.key)}
                                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#053B5A]/8 hover:bg-[#053B5A] text-[#053B5A] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                                  >
                                    <span>
                                      {isLastField
                                        ? isPt
                                          ? 'Concluir'
                                          : 'Done'
                                        : isPt
                                          ? 'Seguinte'
                                          : 'Next'}
                                    </span>
                                    <span aria-hidden="true">↵</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {error && (
                          <p
                            id={`${field.id}-error`}
                            role="alert"
                            className="mt-1.5 pl-1 text-xs font-medium text-rose-600"
                          >
                            {error}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-medium text-rose-700"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      ref={submitButtonRef}
                      type="submit"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-9 py-3 rounded-full bg-[#053B5A] text-white text-sm font-semibold tracking-wide hover:bg-[#0D9488] active:scale-[0.98] transition-all shadow-[0_8px_24px_-6px_rgba(5,59,90,0.28)] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:bg-[#053B5A] disabled:active:scale-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2"
                    >
                      {isSubmitting && (
                        <svg
                          className="w-4 h-4 animate-spin shrink-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="3"
                          />
                          <path
                            className="opacity-90"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V1a11 11 0 00-11 11h3z"
                          />
                        </svg>
                      )}
                      <span>
                        {isSubmitting
                          ? isPt
                            ? 'A enviar...'
                            : 'Sending...'
                          : isPt
                            ? 'Enviar Mensagem'
                            : 'Send Message'}
                      </span>
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Right Column: Executive Consultation Card + Campus Location Map */}
          <div className="lg:col-span-5 space-y-6">
            {/* Dedicated Executive Consultation Card */}
            <div className="rounded-2xl bg-[#053B5A] text-white p-6 sm:p-7 shadow-[0_18px_48px_-14px_rgba(5,59,90,0.22)] flex flex-col items-start gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#2DD4BF]">
                  {isPt ? 'Reunião Direta' : 'Direct Consultation'}
                </p>
                <h2
                  className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {isPt ? 'Agendar Reunião' : 'Book a Meeting'}
                </h2>
                <p className="mt-1.5 text-sm text-white/80 leading-relaxed">
                  {isPt
                    ? 'Prefere conversar diretamente? Agende uma chamada de diagnóstico de 30 minutos com a nossa equipa.'
                    : 'Prefer a direct conversation? Schedule a 30-minute discovery call with our consulting team.'}
                </p>
              </div>

              <a
                href="https://calendar.app.google/gy64Y9GQNR7dTMZP7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 rounded-full bg-white text-[#053B5A] text-sm font-semibold tracking-wide hover:bg-[#2DD4BF] active:scale-[0.98] transition-all shadow-[0_8px_24px_-6px_rgba(2,22,36,0.35)] whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#053B5A]"
              >
                <svg
                  className="w-4 h-4 text-[#0D9488] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>{isPt ? 'Marcar Chamada' : 'Schedule Call'}</span>
                <svg
                  className="w-3.5 h-3.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>

            {/* Interactive Campus Location Map */}
            <LocationMapCard isPt={isPt} />
          </div>
        </div>
      </section>
    </main>
  );
}
