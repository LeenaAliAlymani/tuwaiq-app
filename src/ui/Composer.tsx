import { useSyncExternalStore } from 'react';
import { goTo } from '../app/navigation';
import { answerFor } from '../data/assistant';
import { getState, read, setField, setVar, useStore } from '../lib/store';
import { Art } from './Art';

type Kind = 'assistant' | 'chat';
let drafts: Record<Kind, string> = { assistant: '', chat: '' };
const subs = new Set<() => void>();
const setDraft = (k: Kind, v: string) => {
  drafts = { ...drafts, [k]: v };
  subs.forEach((s) => s());
};
const useDraft = (k: Kind) =>
  useSyncExternalStore(
    (l) => {
      subs.add(l);
      return () => subs.delete(l);
    },
    () => drafts[k],
  );

interface Message {
  me: boolean;
  text: string;
  time: string;
}
const KEY = 'chat|messages';
const messages = (): Message[] => {
  try {
    return JSON.parse(getState().fields[KEY] ?? '[]');
  } catch {
    return [];
  }
};
const push = (m: Omit<Message, 'time'>) =>
  setField(
    KEY,
    JSON.stringify([
      ...messages(),
      { ...m, time: new Intl.DateTimeFormat('ar-SA-u-nu-latn', { hour: 'numeric', minute: '2-digit' }).format(new Date()) },
    ]),
  );

function send(kind: Kind) {
  const text = drafts[kind].trim();
  if (!text) return;
  setDraft(kind, '');
  if (kind === 'chat') {
    push({ me: true, text });
    setTimeout(() => push({ me: false, text: 'وصلتني رسالتك، أرد عليك بعد الجلسة.' }), 1400);
    return;
  }
  const { answer, id } = answerFor(text, String(read('assistant/role')));
  setVar('assistant/question', text);
  setVar('assistant/answer', answer);
  setVar('assistant/topic', id);
  goTo('70b-shared-assistant-answer', 'forward');
}

export function ComposerField({ kind, placeholder }: { kind: Kind; placeholder: string }) {
  const value = useDraft(kind);
  return (
    <input
      className="field flex-1 text-right text-[16px] leading-[24px] text-text-primary placeholder:text-text-secondary"
      value={value}
      placeholder={placeholder}
      aria-label={placeholder}
      dir="auto"
      enterKeyHint="send"
      onChange={(e) => setDraft(kind, e.target.value)}
      onKeyDown={(e) => e.key === 'Enter' && send(kind)}
    />
  );
}
export const ComposerSend = ({ kind, icon }: { kind: Kind; icon: string }) => (
  <button type="button" aria-label="إرسال" className="tap shrink-0" onClick={() => send(kind)}>
    <Art name={icon} />
  </button>
);

/** الرسائل التي يكتبها المستخدم في محادثة المدرب */
export function SentMessages() {
  useStore((s) => s.fields[KEY]);
  return (
    <>
      {messages().map((m, i) => (
        <div
          key={i}
          ref={(el) => el?.scrollIntoView({ block: 'end' })}
          className={`w-full shrink-0 flex flex-col gap-[4px] ${m.me ? 'items-start' : 'items-end'}`}
        >
          <p
            className={`max-w-[264px] p-[12px] rounded-[16px] text-right text-[16px] leading-[24px] ${m.me ? 'bg-action-primary text-text-on-action' : 'bg-surface-sheet text-text-primary outline-[1px] outline-solid -outline-offset-[1px] outline-border-default'}`}
          >
            {m.text}
          </p>
          <p className="text-[12px] leading-[16px] font-medium text-text-secondary">{m.time}</p>
        </div>
      ))}
    </>
  );
}
