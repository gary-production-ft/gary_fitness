import React from 'react';

interface QuickActionsProps {
  onSelect: (prompt: string) => void;
  onAction?: (action: string) => void;
  disabled?: boolean;
}

interface QuickPromptItem {
  label: string;
  prompt?: string;
  action?: 'open_plan_generator' | 'open_voice_coach' | 'scroll_to_registration' | 'scroll_to_location';
}

const QUICK_PROMPTS: QuickPromptItem[] = [
  { label: '🎙️ Live Voice Coach', action: 'open_voice_coach' },
  { label: '🥗 Custom Diet & Workout Plan', action: 'open_plan_generator' },
  { label: '🔥 Claim Free Pass', prompt: 'I want to claim a free single session pass. How does it work?' },
  { label: '📍 Rooftop Location', prompt: 'Where is Gary Fitness located at Gary Fitness and what are the gym hours?' },
  { label: '🏋️ Workout Disciplines', prompt: 'What training programs and fitness disciplines do you offer at Gary Fitness?' },
  { label: '💳 Membership Pricing', prompt: 'What are your membership options and rates?' },
  { label: '🥊 Kickboxing & CrossFit', prompt: 'Tell me about Kickboxing and CrossFit training at Gary Fitness.' },
  { label: '💪 Intense Chest Day', prompt: 'Give me an intense chest workout routine for today.' },
];

export const ChatbotQuickActions: React.FC<QuickActionsProps> = ({ onSelect, onAction, disabled }) => {
  const handleClick = (item: QuickPromptItem) => {
    if (item.action && onAction) {
      onAction(item.action);
    } else if (item.prompt) {
      onSelect(item.prompt);
    }
  };

  return (
    <div className="relative border-t border-white/10 bg-[#111111]">
      {/* Scrollable Pills Container with snap and edge visibility (D11) */}
      <div
        data-lenis-prevent
        className="flex flex-nowrap items-center gap-2 px-3 py-2.5 overflow-x-auto overflow-y-hidden overscroll-contain select-none snap-x snap-mandatory scroll-px-3"
      >
        {QUICK_PROMPTS.map((item, index) => (
          <button
            key={index}
            type="button"
            disabled={disabled}
            onClick={() => handleClick(item)}
            className={`text-[10.5px] font-sans font-bold tracking-wider uppercase px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 shadow-sm snap-start ${
              item.action === 'open_voice_coach'
                ? 'bg-[#C6FF00] text-black hover:bg-[#D4FF33] border border-[#C6FF00]'
                : item.action === 'open_plan_generator'
                ? 'bg-[#1c1c1c] text-[#C6FF00] border border-[#C6FF00]/40 hover:bg-[#C6FF00] hover:text-black'
                : 'bg-[#1c1c1c] hover:bg-[#C6FF00] text-[#0A0A0A]/80 hover:text-black border border-white/10 hover:border-[#C6FF00]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};
