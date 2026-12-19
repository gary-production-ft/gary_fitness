import React, { useState } from 'react';
import { Clock, MapPin, User } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

export const Schedule: React.FC = () => {
  const days = siteConfig.schedule.days;
  const [selectedDay, setSelectedDay] = useState(days[0].day);

  const currentDay = days.find((d) => d.day === selectedDay) ?? days[0];

  return (
    <section id="schedule" className="py-24 md:py-32 bg-[#111113] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            sectionNumber={siteConfig.schedule.sectionNumber}
            subtitle={siteConfig.schedule.eyebrow}
            title="WEEKLY"
            highlight="SCHEDULE."
            className="mb-0"
          />
          <p className="text-sm text-[#9A9AA0] max-w-md">
            {siteConfig.schedule.subheadline}
          </p>
        </div>

        {/* Day Selector Tabs */}
        <div
          role="tablist"
          aria-label="Class schedule days"
          className="flex gap-2 overflow-x-auto no-scrollbar pb-4 mb-6 border-b border-white/[0.08]"
        >
          {days.map((d) => {
            const active = d.day === selectedDay;
            return (
              <button
                key={d.day}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDay(d.day)}
                className={`font-mono-tech text-xs uppercase tracking-[0.18em] px-5 py-3 border shrink-0 transition-colors min-h-[44px] ${
                  active
                    ? 'bg-[#C6FF00] text-[#0A0A0A] border-[#C6FF00] font-bold'
                    : 'bg-[#151518] text-[#9A9AA0] border-white/10 hover:text-[#F5F5F0]'
                }`}
              >
                {d.shortDay}
              </button>
            );
          })}
        </div>

        {/* Slots List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentDay.slots.map((slot) => (
            <div
              key={slot.id}
              className="bg-[#151518] border border-white/[0.08] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#C6FF00]/40 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#C6FF00] mb-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{slot.time}</span>
                  <span className="text-white/25">•</span>
                  <span className="text-[#9A9AA0]">{slot.level}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-[#F5F5F0]">
                  {slot.className}
                </h3>
              </div>

              <div className="flex sm:flex-col items-start sm:items-end gap-2 sm:gap-1 font-mono-tech text-[11px] text-[#9A9AA0] shrink-0">
                <span className="inline-flex items-center gap-1.5 text-[#F5F5F0]/85">
                  <User className="w-3.5 h-3.5 text-[#C6FF00]" />
                  {slot.trainer}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#9A9AA0]" />
                  {slot.zone}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
