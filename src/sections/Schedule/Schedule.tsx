import React, { useState } from 'react';
import { Clock, MapPin, User } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

export const Schedule: React.FC = () => {
  const days = siteConfig.schedule.days;
  const [selectedDay, setSelectedDay] = useState(days[0].day);

  const currentDay = days.find((d) => d.day === selectedDay) ?? days[0];

  return (
    <section id="schedule" className="py-24 md:py-36 bg-[#0C0C0F] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            sectionNumber="08"
            subtitle={siteConfig.schedule.eyebrow}
            title="WEEKLY"
            highlight="SCHEDULE."
            className="mb-0"
          />
          <p className="text-sm text-[#9898A4] max-w-md">
            {siteConfig.schedule.subheadline}
          </p>
        </div>

        {/* Pill Day Selector Tabs */}
        <div
          role="tablist"
          aria-label="Class schedule days"
          className="flex gap-2 overflow-x-auto no-scrollbar pb-5 mb-6 border-b border-white/[0.08]"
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
                className={`font-mono-tech text-xs uppercase tracking-[0.18em] px-5 py-2.5 rounded-full border shrink-0 transition-all duration-300 min-h-[44px] ${
                  active
                    ? 'bg-[#D4D4D8] text-[#060608] border-[#D4D4D8] font-bold shadow-[0_0_20px_rgba(212,212,216,0.28)]'
                    : 'bg-[#121216] text-[#9898A4] border-white/10 hover:text-[#F6F6F2]'
                }`}
              >
                {d.shortDay}
              </button>
            );
          })}
        </div>

        {/* Double-Bezel Slots List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentDay.slots.map((slot) => (
            <div key={slot.id} className="bezel-shell">
              <div className="bezel-core p-5 sm:p-6 h-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#15151b] transition-colors">
                <div>
                  <div className="flex items-center gap-2 font-mono-tech text-xs text-[#D4D4D8] mb-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{slot.time}</span>
                    <span className="text-white/25">•</span>
                    <span className="text-[#9898A4]">{slot.level}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-[#F6F6F2]">
                    {slot.className}
                  </h3>
                </div>

                <div className="flex sm:flex-col items-start sm:items-end gap-2 sm:gap-1 font-mono-tech text-[11px] text-[#9898A4] shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-[#F6F6F2]/85">
                    <User className="w-3.5 h-3.5 text-[#D4D4D8]" />
                    {slot.trainer}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9898A4]" />
                    {slot.zone}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
