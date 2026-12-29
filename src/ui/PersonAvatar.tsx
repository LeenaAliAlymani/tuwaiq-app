import { lookOf, me, type PersonId } from '../app/people';
import { useStore } from '../lib/store';
import { variantSets } from '../design-system/variant-sets';

const plain = (_: string, fallback: string) => fallback;

/** وجه الشخص بطبقاته: الشعر ثم العيون والفم والإكسسوار. القياسات من مكوّن الشخصية 160×160 */
export function PersonAvatar({
  who,
  scale,
  x = 0,
  y = 0,
  mouth = 0,
}: {
  /** me: صاحب الحساب المفتوح */ who: PersonId | 'me';
  scale: number;
  x?: number;
  y?: number;
  mouth?: number;
}) {
  const look = useStore((s) => lookOf(who === 'me' ? me(s) : who, s));
  if (look.photo) return <img src={look.photo} alt="" className="absolute inset-0 size-full object-cover" />;
  const layers: [string, string, number][] = [
    [look.female ? 'avatar-hair-female' : 'avatar-hair-male', look.hair, 0],
    [look.female ? 'avatar-eyes' : 'avatar-eyes-plain', look.eyes, 0],
    ['avatar-mouth', look.mouth, mouth],
    ['avatar-accessory', look.accessory, 0],
  ];
  return (
    <>
      {layers.map(([set, value, shift]) => {
        const Part = variantSets[set]?.[`الخيار=${value}`];
        return Part ? (
          <div
            key={set}
            className="absolute origin-top-left w-[160px] h-[160px]"
            style={{ left: x, top: y + shift, transform: `scale(${scale})` }}
          >
            <Part className="relative size-full" t={plain} ic={plain} />
          </div>
        ) : null;
      })}
    </>
  );
}
