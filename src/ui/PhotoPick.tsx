import { useRef, useState } from 'react';
import { savePhoto } from '../app/people';
import { run } from '../app/runner';
import { ListRow } from '../design-system/components';
import { call, go, open, set } from '../lib/actions';
import { Tap } from './Tap';

/** بعد الحفظ: يرجع لحسابي ويأكد الحفظ */
export const savedLook = [
  set('toast/title', 'حُفظت شخصيتك'),
  set('toast/body', 'تشوفها في حسابك وفي الرئيسية.'),
  go('63-shared-profile-roleswitcher', 'fade'),
  open('00c-shared-toastoverlay', 'fade'),
];

/** صورة من ألبوم الجوال أو الكاميرا، تُحفظ على الجهاز فقط */
export function PhotoPick() {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <Tap
        className="relative w-full shrink-0 flex flex-col p-[6px_16px] bg-surface-card rounded-[16px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default"
        on={[call(() => input.current?.click())]}
      >
        <ListRow
          v="chevron-21"
          className="relative w-full shrink-0"
          t={['أو ارفع صورتك', busy ? 'نجهّز صورتك…' : 'من ألبومك أو صوّرها الآن']}
        />
      </Tap>
      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (!f) return;
          setBusy(true);
          const ok = await savePhoto(f);
          setBusy(false);
          run(
            ok
              ? savedLook
              : [
                  set('toast/title', 'ما قدرنا نفتح الصورة'),
                  set('toast/body', 'جرّب صورة ثانية بصيغة JPG أو PNG.'),
                  open('00d-shared-toastoverlay-warning', 'fade'),
                ],
          );
        }}
      />
    </>
  );
}
