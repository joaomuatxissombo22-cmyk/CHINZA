import React, { useMemo, useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, Send, Mail } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SERVICES } from '../data/services';
import { COMPANY_INFO } from '../config/company';
import { useLanguage } from '../i18n/LanguageContext';

interface QuoteFormProps {
  defaultService?: string;
  defaultSubject?: string;
  compact?: boolean;
}

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  description: string;
  website: string; // honeypot
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export const QuoteForm: React.FC<QuoteFormProps> = ({
  defaultService = '',
  defaultSubject = '',
  compact = false,
}) => {
  const { lang, t } = useLanguage();
  const mountedAtRef = useRef<number>(Date.now());

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    service: defaultService || SERVICES[0].title.pt,
    subject: defaultSubject,
    description: '',
    website: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const serviceOptions = useMemo(
    () => [
      ...SERVICES.map((s) => ({ value: s.title.pt, label: t(s.title) })),
      {
        value: 'Parceria / Fornecedor',
        label: t('Parceria / Registo de Fornecedor', 'Partnership / Supplier Registration'),
      },
      {
        value: 'Outro Assunto Comercial',
        label: t('Outro Assunto Comercial', 'Other Commercial Inquiry'),
      },
    ],
    [lang, t]
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = t(
        'Indique o seu nome completo.',
        'Please enter your full name.'
      );
    }
    if (values.companyName.trim().length < 2) {
      next.companyName = t(
        'Indique o nome da empresa ou organização.',
        'Please enter your company or organization name.'
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      next.email = t(
        'Indique um endereço de email válido.',
        'Please enter a valid email address.'
      );
    }
    if (values.phone.trim().length < 6) {
      next.phone = t(
        'Indique um número de telefone válido.',
        'Please enter a valid phone number.'
      );
    }
    if (!values.service) {
      next.service = t(
        'Seleccione o serviço pretendido.',
        'Please select the desired service.'
      );
    }
    if (values.subject.trim().length < 3) {
      next.subject = t(
        'Indique o assunto da solicitação.',
        'Please enter a subject for your request.'
      );
    }
    if (values.description.trim().length < 10) {
      next.description = t(
        'Descreva brevemente a sua necessidade (mínimo 10 caracteres).',
        'Please briefly describe your requirement (at least 10 characters).'
      );
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setServerError('');

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT || '/api/contact';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...values,
          submittedAt: mountedAtRef.current,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok === false) {
        throw new Error(
          data.error ||
            t(
              'Ocorreu um erro ao processar a sua solicitação. Tente novamente ou utilize o contacto directo.',
              'An error occurred while processing your request. Please try again or use direct contact.'
            )
        );
      }

      setReferenceId(data.referenceId || `CHZ-${Date.now().toString().slice(-6)}`);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setServerError(
        err instanceof Error
          ? err.message
          : t(
              'Não foi possível enviar o pedido neste momento.',
              'Unable to submit the request at this time.'
            )
      );
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Cotação CHINZA] ${values.subject || values.service}`);
    const body = encodeURIComponent(
      `Nome: ${values.fullName}\nEmpresa: ${values.companyName}\nEmail: ${values.email}\nTelefone: ${values.phone}\nServiço: ${values.service}\n\nDescrição:\n${values.description}`
    );
    return `mailto:comercial@chinzalda.com?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Olá equipa CHINZA, gostaria de solicitar informação/cotação sobre ${values.service}.\nEmpresa: ${values.companyName || '-'}\nAssunto: ${values.subject || '-'}`
    );
    return `${COMPANY_INFO.primaryPhone.whatsappUrl}?text=${text}`;
  };

  if (status === 'success') {
    return (
      <div className="bg-white border border-slate-200 p-8 md:p-10">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 bg-[#0B1728] text-[#C6A15B] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#C6A15B] uppercase">
              {t('Solicitação Registada', 'Request Submitted')} · {referenceId}
            </p>
            <h3 className="text-2xl font-bold text-[#0B1728]">
              {t(
                'Obrigado pelo seu contacto, ' + values.fullName + '.',
                'Thank you for reaching out, ' + values.fullName + '.'
              )}
            </h3>
            <p className="text-sm text-[#252B33]/80 leading-relaxed max-w-xl">
              {t(
                'A sua solicitação foi encaminhada para a equipa comercial da CHINZA Luanda, Lda. (comercial@chinzalda.com). Analisaremos os requisitos técnicos e entraremos em contacto com a maior brevidade.',
                'Your inquiry has been routed to the commercial team at CHINZA Luanda, Lda. (comercial@chinzalda.com). We will review your technical requirements and respond promptly.'
              )}
            </p>
            <div className="pt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setValues({
                    fullName: '',
                    companyName: '',
                    email: '',
                    phone: '',
                    service: defaultService || SERVICES[0].title.pt,
                    subject: '',
                    description: '',
                    website: '',
                  });
                }}
                className="px-5 py-2.5 text-sm font-semibold bg-[#0B1728] text-white hover:bg-[#172B45] transition-colors whitespace-nowrap"
              >
                {t('Enviar Nova Solicitação', 'Submit Another Request')}
              </button>
              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-[#0B1728]/20 text-[#0B1728] hover:border-[#C6A15B] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                {t('Acompanhar via WhatsApp', 'Follow Up via WhatsApp')}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="chinza-website">Website</label>
        <input
          id="chinza-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleChange('website', e.target.value)}
        />
      </div>

      {status === 'error' && serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 text-red-900 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <p className="font-medium">{serverError}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold underline text-red-900"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                {t('Abrir no Cliente de Email', 'Open in Email Client')}
              </a>
              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold underline text-red-900"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                {t('Enviar via WhatsApp', 'Send via WhatsApp')}
              </a>
            </div>
          </div>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'sm:grid-cols-2'} gap-5`}>
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-[#0B1728] mb-1.5">
            {t('Nome completo', 'Full Name')} <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder={t('Ex.: Carlos António', 'e.g. Carlos António')}
            className={`w-full px-4 py-3 text-sm bg-white border ${
              errors.fullName ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1728]'
            } text-[#252B33] placeholder:text-slate-400 transition-colors`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-semibold text-[#0B1728] mb-1.5">
            {t('Nome da empresa', 'Company Name')} <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id="companyName"
            type="text"
            required
            value={values.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            placeholder={t('Nome da organização', 'Organization name')}
            className={`w-full px-4 py-3 text-sm bg-white border ${
              errors.companyName ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1728]'
            } text-[#252B33] placeholder:text-slate-400 transition-colors`}
          />
          {errors.companyName && <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#0B1728] mb-1.5">
            {t('Email corporativo', 'Corporate Email')} <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="nome@empresa.com"
            className={`w-full px-4 py-3 text-sm bg-white border ${
              errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1728]'
            } text-[#252B33] placeholder:text-slate-400 transition-colors`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-[#0B1728] mb-1.5">
            {t('Telefone', 'Phone Number')} <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+244 9XX XXX XXX"
            className={`w-full px-4 py-3 text-sm bg-white border ${
              errors.phone ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1728]'
            } text-[#252B33] placeholder:text-slate-400 transition-colors`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-semibold text-[#0B1728] mb-1.5">
            {t('Serviço pretendido', 'Desired Service')} <span className="text-[#C6A15B]">*</span>
          </label>
          <select
            id="service"
            value={values.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className={`w-full px-4 py-3 text-sm bg-white border ${
              errors.service ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1728]'
            } text-[#252B33] transition-colors`}
          >
            {serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-semibold text-[#0B1728] mb-1.5">
            {t('Assunto', 'Subject')} <span className="text-[#C6A15B]">*</span>
          </label>
          <input
            id="subject"
            type="text"
            required
            value={values.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            placeholder={t('Ex.: Pedido de cotação de equipamentos', 'e.g. Equipment quotation request')}
            className={`w-full px-4 py-3 text-sm bg-white border ${
              errors.subject ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1728]'
            } text-[#252B33] placeholder:text-slate-400 transition-colors`}
          />
          {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-semibold text-[#0B1728] mb-1.5">
          {t('Descrição da necessidade', 'Requirement Description')} <span className="text-[#C6A15B]">*</span>
        </label>
        <textarea
          id="description"
          rows={compact ? 4 : 5}
          required
          value={values.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder={t(
            'Indique especificações técnicas, quantidades, local de entrega ou prazos pretendidos...',
            'Provide technical specifications, quantities, delivery location, or target schedule...'
          )}
          className={`w-full px-4 py-3 text-sm bg-white border ${
            errors.description ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1728]'
          } text-[#252B33] placeholder:text-slate-400 transition-colors`}
        />
        {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        <p className="text-xs text-[#252B33]/70">
          {t(
            'Encaminhamento comercial directo para comercial@chinzalda.com.',
            'Routed directly to comercial@chinzalda.com.'
          )}
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold bg-[#C6A15B] text-[#0B1728] hover:bg-[#B38D47] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          {status === 'submitting'
            ? t('A Enviar Solicitação...', 'Submitting Request...')
            : t('Enviar Solicitação', 'Submit Request')}
        </button>
      </div>
    </form>
  );
};
