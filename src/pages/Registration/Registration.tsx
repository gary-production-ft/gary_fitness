import React, { useState, useRef, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  ArrowUpRight,
  Ticket,
  Copy,
  Check,
} from 'lucide-react';
import { leadSchema, type LeadFormValues } from '../../schemas/leadSchema';
import { submitLead } from '../../services/leadService';
import type { Lead } from '../../types/lead';
import { AnimatedButton } from '../../components/AnimatedButton/AnimatedButton';

export const Registration: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submittedLead, setSubmittedLead] = useState<Lead | null>(null);
  const [copied, setCopied] = useState(false);
  const submittingRef = useRef(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const fullNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      preferredTime: 'morning',
      fitnessGoal: 'strength',
      experienceLevel: 'beginner',
    },
  });

  const { ref: fullNameFormRef, ...fullNameRest } = register('fullName');
  const { ref: phoneFormRef, ...phoneRest } = register('phone');

  const onSubmit = useCallback(async (data: LeadFormValues) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const result = await submitLead({
        fullName: data.fullName,
        phone: data.phone,
        email: data.email || undefined,
        preferredTime: data.preferredTime,
        fitnessGoal: data.fitnessGoal,
        experienceLevel: data.experienceLevel,
      });

      if (result.success) {
        setSubmittedLead(result.lead);
        reset();
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setSubmissionError(msg);
    } finally {
      setIsSubmitting(false);
      submittingRef.current = false;
    }
  }, [reset]);

  const onValidationError = useCallback(() => {
    setTimeout(() => {
      if (errorSummaryRef.current) {
        errorSummaryRef.current.focus();
      } else if (fullNameRef.current && errors.fullName) {
        fullNameRef.current.focus();
      } else if (phoneRef.current && errors.phone) {
        phoneRef.current.focus();
      }
    }, 50);
  }, [errors]);

  const copyRefToClipboard = (ref: string) => {
    navigator.clipboard.writeText(ref);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const errorKeys = Object.keys(errors) as Array<keyof typeof errors>;
  const hasErrors = errorKeys.length > 0;

  return (
    <div className="pt-28 sm:pt-36 pb-20 sm:pb-28 min-h-screen bg-[#060608] text-[#F6F6F2]">
      {/* Page Hero Header */}
      <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4D4D8]/10 border border-[#D4D4D8]/30 text-[#D4D4D8] font-mono-tech text-[11px] uppercase tracking-widest mb-5">
          <Ticket className="w-3.5 h-3.5" />
          COMPLIMENTARY ACCESS APPLICATION
        </div>
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase text-[#F6F6F2] tracking-tight mb-3 break-words">
          START YOUR <span className="text-[#D4D4D8]">SESSION.</span>
        </h1>
        <p className="text-xs sm:text-base text-[#9898A4] max-w-lg mx-auto">
          Your first step towards a stronger version of yourself.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <AnimatePresence mode="wait">
          {submittedLead ? (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className="bezel-shell-accent"
            >
              <div className="bezel-core p-8 sm:p-12 text-center shadow-2xl">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#D4D4D8]/15 border border-[#D4D4D8]/30 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-[#D4D4D8]" />
                  </div>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl uppercase text-[#F6F6F2] tracking-tight mb-2">
                  Application Received
                </h2>
                <p className="text-[#9898A4] text-sm max-w-sm mx-auto mb-8">
                  Our team will contact you within 24 hours to confirm your complimentary session.
                </p>

                {submittedLead.bookingReference && (
                  <div className="mb-8 p-4 rounded-2xl bg-[#16161c] border border-[#D4D4D8]/30 inline-flex flex-col sm:flex-row items-center gap-3 mx-auto">
                    <div className="text-left">
                      <p className="text-[10px] uppercase tracking-widest text-[#9898A4] font-mono-tech mb-0.5">
                        Reference ID
                      </p>
                      <p className="text-lg font-black font-mono-tech text-[#D4D4D8] tracking-widest">
                        {submittedLead.bookingReference}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyRefToClipboard(submittedLead.bookingReference!)}
                      className="p-2.5 rounded-full border border-white/15 hover:border-[#D4D4D8]/50 text-white/60 hover:text-[#D4D4D8] transition-colors cursor-pointer"
                      aria-label="Copy reference ID"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                )}

                <div className="mb-8 p-5 rounded-2xl bg-[#16161c] border border-white/10 text-left space-y-3 max-w-sm mx-auto">
                  <p className="text-xs uppercase font-bold tracking-wider text-[#9898A4] mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#D4D4D8]" /> What to bring
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#9898A4]">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D8] shrink-0" />
                      Clean change of sports shoes (mandatory for platform hygiene)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D8] shrink-0" />
                      Personal workout towel
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D8] shrink-0" />
                      Digital confirmation pass or Reference ID above
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <AnimatedButton to="/" variant="outline" showTrailingBadge className="w-full sm:w-auto">
                    <span>Return To Home</span>
                  </AnimatedButton>
                  <button
                    type="button"
                    onClick={() => setSubmittedLead(null)}
                    className="text-xs uppercase tracking-wider text-[#9898A4] hover:text-white underline py-2"
                  >
                    Submit another application
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bezel-shell"
            >
              <div className="bezel-core p-6 sm:p-10 shadow-2xl">
                {hasErrors && (
                  <div
                    ref={errorSummaryRef}
                    role="alert"
                    aria-live="assertive"
                    tabIndex={-1}
                    className="mb-6 p-4 rounded-2xl bg-[#1A1310] border border-[#D4D4D8]/60 flex items-start gap-3 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-[#D4D4D8]"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 text-[#D4D4D8] mt-0.5" />
                    <div>
                      <p className="font-bold text-white mb-1">
                        Please correct {errorKeys.length} error{errorKeys.length > 1 ? 's' : ''} before submitting
                      </p>
                      <ul className="space-y-0.5 text-[#9898A4]">
                        {errors.fullName && <li>• Full name: {errors.fullName.message}</li>}
                        {errors.phone && <li>• Mobile number: {errors.phone.message}</li>}
                        {errors.email && <li>• Email: {errors.email.message}</li>}
                        {errors.preferredTime && <li>• Training time: {errors.preferredTime.message}</li>}
                        {errors.fitnessGoal && <li>• Fitness goal: {errors.fitnessGoal.message}</li>}
                        {errors.experienceLevel && <li>• Experience level: {errors.experienceLevel.message}</li>}
                      </ul>
                    </div>
                  </div>
                )}

                {submissionError && (
                  <div
                    role="alert"
                    className="mb-6 p-4 rounded-2xl bg-[#1A1310] border border-[#D4D4D8]/60 flex items-center gap-3 text-[#D4D4D8] text-xs sm:text-sm"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{submissionError}</span>
                  </div>
                )}

                <form
                  onSubmit={handleSubmit(onSubmit, onValidationError)}
                  className="flex flex-col gap-7"
                  noValidate
                >
                  <div>
                    <label htmlFor="fullName" className="block text-xs uppercase font-bold tracking-wider text-white mb-2">
                      1. FULL NAME <span className="text-[#D4D4D8]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                      {...fullNameRest}
                      ref={(el) => {
                        fullNameFormRef(el);
                        (fullNameRef as React.MutableRefObject<HTMLInputElement | null>).current = el;
                      }}
                      className={`w-full rounded-2xl bg-[#16161c] border ${
                        errors.fullName ? 'border-[#D4D4D8]' : 'border-white/10 focus:border-[#D4D4D8]'
                      } px-4 py-3.5 text-white placeholder-white/30 text-[16px] sm:text-sm outline-none transition-colors focus:ring-1 focus:ring-[#D4D4D8]`}
                    />
                    {errors.fullName && (
                      <p id="err-fullName" className="text-[#D4D4D8] text-xs mt-1.5 font-medium flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-xs uppercase font-bold tracking-wider text-white mb-2">
                        2. MOBILE NUMBER <span className="text-[#D4D4D8]">*</span>
                      </label>
                      <div
                        className={`flex items-center rounded-2xl overflow-hidden bg-[#16161c] border ${
                          errors.phone ? 'border-[#D4D4D8]' : 'border-white/10 focus-within:border-[#D4D4D8]'
                        } transition-colors`}
                      >
                        <div className="px-3.5 py-3.5 bg-white/5 border-r border-white/10 text-xs font-mono-tech font-bold text-[#D4D4D8] select-none shrink-0">
                          +91
                        </div>
                        <input
                          id="phone"
                          type="tel"
                          maxLength={10}
                          placeholder="10-digit number"
                          disabled={isSubmitting}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'err-phone' : undefined}
                          {...phoneRest}
                          ref={(el) => {
                            phoneFormRef(el);
                            (phoneRef as React.MutableRefObject<HTMLInputElement | null>).current = el;
                          }}
                          className="w-full bg-transparent px-3.5 py-3.5 text-white placeholder-white/30 text-[16px] sm:text-sm font-mono-tech outline-none border-0"
                        />
                      </div>
                      {errors.phone && (
                        <p id="err-phone" className="text-[#D4D4D8] text-xs mt-1.5 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs uppercase font-bold tracking-wider text-white mb-2">
                        3. EMAIL ADDRESS <span className="text-white/40 font-normal">(OPTIONAL)</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        {...register('email')}
                        className={`w-full rounded-2xl bg-[#16161c] border ${
                          errors.email ? 'border-[#D4D4D8]' : 'border-white/10 focus:border-[#D4D4D8]'
                        } px-4 py-3.5 text-white placeholder-white/30 text-[16px] sm:text-sm outline-none transition-colors`}
                      />
                      {errors.email && (
                        <p id="err-email" className="text-[#D4D4D8] text-xs mt-1.5 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-white mb-2.5">
                      4. PREFERRED TRAINING TIME <span className="text-[#D4D4D8]">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { value: 'morning', label: 'Morning', sub: '6:00 AM – 10:30 AM' },
                        { value: 'afternoon', label: 'Afternoon', sub: '11:00 AM – 4:00 PM' },
                        { value: 'evening', label: 'Evening', sub: '5:00 PM – 10:00 PM' },
                      ].map((slot) => (
                        <label
                          key={slot.value}
                          className="relative flex flex-col p-4 rounded-2xl border cursor-pointer transition-all border-white/10 bg-[#16161c] hover:border-white/30 has-[:checked]:border-[#D4D4D8] has-[:checked]:bg-[#D4D4D8]/10"
                        >
                          <input
                            type="radio"
                            value={slot.value}
                            {...register('preferredTime')}
                            disabled={isSubmitting}
                            className="peer sr-only"
                          />
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-white uppercase peer-checked:text-[#D4D4D8]">{slot.label}</span>
                            <span className="w-2 h-2 rounded-full bg-white/20 peer-checked:bg-[#D4D4D8]" />
                          </div>
                          <span className="text-[11px] text-[#9898A4] font-mono-tech">{slot.sub}</span>
                        </label>
                      ))}
                    </div>
                    {errors.preferredTime && (
                      <p className="text-[#D4D4D8] text-xs mt-1.5 font-medium">
                        {errors.preferredTime.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-white mb-2.5">
                      5. PRIMARY FITNESS GOAL <span className="text-[#D4D4D8]">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { value: 'weight-loss', label: 'Weight Loss' },
                        { value: 'muscle-building', label: 'Muscle Building' },
                        { value: 'strength', label: 'Raw Strength' },
                        { value: 'general-fitness', label: 'General Fitness' },
                      ].map((goal) => (
                        <label
                          key={goal.value}
                          className="p-3.5 rounded-2xl border cursor-pointer transition-all text-center flex flex-col justify-center items-center min-h-[52px] border-white/10 bg-[#16161c] hover:border-white/30 text-[#9898A4] hover:text-[#F6F6F2] has-[:checked]:border-[#D4D4D8] has-[:checked]:bg-[#D4D4D8]/10 has-[:checked]:text-[#D4D4D8]"
                        >
                          <input
                            type="radio"
                            value={goal.value}
                            {...register('fitnessGoal')}
                            disabled={isSubmitting}
                            className="sr-only"
                          />
                          <span className="text-xs font-bold uppercase">
                            {goal.label}
                          </span>
                        </label>
                      ))}
                    </div>
                    {errors.fitnessGoal && (
                      <p className="text-[#D4D4D8] text-xs mt-1.5 font-medium">
                        {errors.fitnessGoal.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-white mb-2.5">
                      6. TRAINING EXPERIENCE LEVEL <span className="text-[#D4D4D8]">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { value: 'beginner', label: 'Beginner', desc: '< 6 months consistent lifting' },
                        { value: 'intermediate', label: 'Intermediate', desc: '1 - 3 years structured training' },
                        { value: 'advanced', label: 'Advanced', desc: '3+ years athletic background' },
                      ].map((lvl) => (
                        <label
                          key={lvl.value}
                          className="p-4 rounded-2xl border cursor-pointer transition-all flex flex-col border-white/10 bg-[#16161c] hover:border-white/30 has-[:checked]:border-[#D4D4D8] has-[:checked]:bg-[#D4D4D8]/10"
                        >
                          <input
                            type="radio"
                            value={lvl.value}
                            {...register('experienceLevel')}
                            disabled={isSubmitting}
                            className="peer sr-only"
                          />
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-white uppercase peer-checked:text-[#D4D4D8]">{lvl.label}</span>
                            <span className="w-2 h-2 rounded-full bg-white/20 peer-checked:bg-[#D4D4D8]" />
                          </div>
                          <span className="text-[11px] text-[#9898A4] leading-snug">{lvl.desc}</span>
                        </label>
                      ))}
                    </div>
                    {errors.experienceLevel && (
                      <p className="text-[#D4D4D8] text-xs mt-1.5 font-medium">
                        {errors.experienceLevel.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group w-full relative inline-flex items-center justify-center font-bold uppercase tracking-wider text-xs sm:text-sm px-8 py-4 rounded-full bg-[#D4D4D8] text-[#060608] hover:bg-[#F4F4F5] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-[0_12px_36px_-10px_rgba(212,212,216,0.45)] cursor-pointer min-h-[52px]"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          PROCESSING APPLICATION...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          SUBMIT MY APPLICATION <ArrowUpRight className="w-4 h-4" />
                        </span>
                      )}
                    </button>
                    <p className="text-center text-[11px] text-white/40 mt-3">
                      No payment collected • No spam guarantee
                    </p>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
