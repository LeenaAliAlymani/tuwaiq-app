/** 41-Graduate-Certificate-Details — Figma 168:2859 */
import { say } from '../app/people';
import { Art, Screen, StatusBarSpace } from '../ui';
import { go, open, ref, set, when, eq } from '../lib/actions';
import { Button, TopBar } from '../design-system/components';

export default function Screen41GraduateCertificateDetails() {
  return (
    <Screen name="41-graduate-certificate-details" minHeight={628} layout="flex flex-col items-start" className="bg-surface-base">
      <Art name="pixel-wave" className="absolute right-[11px] bottom-[calc(104px+var(--sab))] text-art-sky opacity-[0.7]" />
      <Art name="pixel-stairs" className="absolute left-[-36px] top-[calc(40px+var(--dt))] text-art-sky opacity-[0.7]" />
      <StatusBarSpace />
      <TopBar
        v="none"
        className="relative w-full min-h-[56px] shrink-0"
        t={['الشهادة']}
        a={[
          [
            when([eq(ref('nav/certificate-from'), 'graduate'), [go('39-graduate-home-default', 'back')]], [true, []]),
            when([eq(ref('nav/certificate-from'), 'certificates'), [go('40-graduate-certificates-default', 'back')]], [true, []]),
          ],
        ]}
      />
      <div className="relative w-full flex-1 min-h-0 flex flex-col gap-[20px] items-start pt-[4px] pb-[24px] pr-[20px] pl-[20px] overflow-hidden">
        <div className="relative w-full h-[252px] shrink-0 bg-p-white-s rounded-[8px] outline-[1px] outline-solid -outline-offset-[1px] outline-border-default overflow-hidden">
          <Art name="shape-38" className="absolute left-[calc(50%-162.5px)] top-[8px]" />
          <Art name="logo-horizontal-4" className="absolute right-[16px] top-[30px]" />
          <p className="absolute left-[calc(50%-100px)] w-[200px] top-[48px] h-[17px] text-center font-system text-[12px] font-bold leading-[17px] text-p-slate-900-s">
            شهادة اجتياز معسكر
          </p>
          <p className="absolute left-[calc(50%-100px)] w-[200px] top-[65px] h-[13px] text-center font-system text-[9px] font-semibold leading-[13px] text-p-slate-900-s">
            Certificate of Achievement
          </p>
          <p className="absolute right-[16px] w-[140px] top-[88px] h-[11px] text-right font-system text-[7.5px] font-semibold leading-[11px] text-p-slate-900-s">
            تمنح أكاديمية طويق:
          </p>
          <p className="absolute left-[16px] w-[150px] top-[88px] h-[9px] text-left font-system text-[6.5px] font-semibold leading-[9px] text-p-slate-900-s">
            Tuwaiq Academy certifies that:
          </p>
          <p className="absolute right-[16px] w-[140px] top-[99px] h-[11px] text-right font-system text-[7.5px] font-medium leading-[11px] text-p-purple-600-s">
            {say('ريم القحطاني')}
          </p>
          <p className="absolute left-[16px] w-[150px] top-[99px] h-[9px] text-left font-system text-[6.5px] font-medium leading-[9px] text-p-purple-600-s">
            {say('Reem Alqahtani')}
          </p>
          <p className="absolute right-[16px] w-[140px] top-[120px] h-[11px] text-right font-system text-[7.5px] font-semibold leading-[11px] text-p-slate-900-s">
            شهادة اجتياز معسكر:
          </p>
          <p className="absolute left-[16px] w-[150px] top-[120px] h-[9px] text-left font-system text-[6.5px] font-semibold leading-[9px] text-p-slate-900-s">
            Has successfully completed bootcamp:
          </p>
          <p className="absolute right-[16px] w-[140px] top-[131px] h-[11px] text-right font-system text-[7.5px] font-medium leading-[11px] text-p-purple-600-s">
            الحوسبة السحابية
          </p>
          <p className="absolute left-[16px] w-[150px] top-[131px] h-[9px] text-left font-system text-[6.5px] font-medium leading-[9px] text-p-purple-600-s">
            Cloud Computing
          </p>
          <p className="absolute right-[16px] w-[140px] top-[152px] h-[11px] text-right font-system text-[7.5px] font-medium leading-[11px] text-p-slate-900-s">
            بإجمالي (240) ساعة تدريبية
          </p>
          <p className="absolute left-[16px] w-[150px] top-[152px] h-[9px] text-left font-system text-[6.5px] font-medium leading-[9px] text-p-slate-900-s">
            with a total of 240 training hours
          </p>
          <p className="absolute right-[16px] w-[140px] top-[163px] h-[11px] text-right font-system text-[7.5px] font-medium leading-[11px] text-p-slate-900-s">
            خلال الفترة من: 06/09/2026
          </p>
          <p className="absolute left-[16px] w-[150px] top-[163px] h-[9px] text-left font-system text-[6.5px] font-medium leading-[9px] text-p-slate-900-s">
            Conducted from: 06/09/2026
          </p>
          <p className="absolute right-[16px] w-[140px] top-[174px] h-[11px] text-right font-system text-[7.5px] font-medium leading-[11px] text-p-slate-900-s">
            إلى: 29/10/2026
          </p>
          <p className="absolute left-[16px] w-[150px] top-[174px] h-[9px] text-left font-system text-[6.5px] font-medium leading-[9px] text-p-slate-900-s">
            to: 29/10/2026
          </p>
          <p className="absolute right-[16px] w-[140px] top-[185px] h-[11px] text-right font-system text-[7.5px] font-medium leading-[11px] text-p-slate-900-s">
            مع أطيب الأمنيات بالتوفيق والسداد
          </p>
          <p className="absolute left-[16px] w-[150px] top-[185px] h-[9px] text-left font-system text-[6.5px] font-medium leading-[9px] text-p-slate-900-s">
            With best wishes for success
          </p>
          <p className="absolute right-[16px] w-[100px] top-[206px] h-[9px] text-right font-system text-[6.5px] font-semibold leading-[9px] text-p-slate-900-s">
            الرئيس التنفيذي CEO
          </p>
          <div className="absolute right-[16px] w-[60px] top-[226px] h-[1px] bg-p-slate-300-s" />
          <p className="absolute left-[16px] w-[130px] top-[234px] h-[8px] text-left font-system text-[5.5px] font-medium leading-[8px] text-p-slate-600-s">
            رقم التحقق: TQ-C-58213
          </p>
          <p className="absolute right-[16px] w-[130px] top-[234px] h-[8px] text-right font-system text-[5.5px] font-medium leading-[8px] text-p-slate-600-s">
            تاريخ الإصدار: 29/10/2026
          </p>
          <div className="absolute left-[calc(50%-30px)] w-[60px] top-[180px] h-[60px] overflow-hidden">
            <div
              className="absolute left-[0px] w-[60px] top-[0px] bottom-[0px] rounded-full"
              style={{ background: 'linear-gradient(135deg, #9e701a 14.29%, #f7de8c 50%, #d4a638 85.71%)' }}
            />
            <div
              className="absolute left-[4px] w-[52px] top-[4px] h-[52px] rounded-full"
              style={{ background: 'linear-gradient(135deg, #f7de8c 14.29%, #d4a638 50%, #9e701a 85.71%)' }}
            />
            <div
              className="absolute left-[7px] w-[46px] top-[7px] h-[46px] rounded-full"
              style={{ background: 'linear-gradient(135deg, #d4a638 14.29%, #f7de8c 50%, #d4a638 85.71%)' }}
            />
            <Art name="logo-mark-7" className="absolute left-[18px] top-[21px] text-p-purple-950-s" />
          </div>
        </div>
        <div className="relative w-full shrink-0 flex gap-[8px] justify-start items-center pt-[12px] pb-[12px] pr-[12px] pl-[12px] bg-surface-success rounded-[12px]">
          <Art name="circle-check-20" className="relative text-text-success" />
          <p className="flex-1 min-w-0 text-right text-[14px] font-semibold leading-[20px] text-text-success">شهادة موثقة برقم تحقق</p>
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-start">
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">رقم التحقق</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">TQ-C-58213</p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">
              ساعات التدريب
            </p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">240 ساعة</p>
          </div>
          <div className="relative w-full h-[1px] shrink-0 bg-border-default" />
          <div className="relative w-full shrink-0 min-h-[40px] flex gap-[12px] justify-start items-center">
            <p className="shrink-0 text-right whitespace-nowrap text-[14px] font-normal leading-[20px] text-text-secondary">المستوى</p>
            <p className="flex-1 min-w-0 text-left text-[14px] font-semibold leading-[20px] text-text-primary">متوسط</p>
          </div>
        </div>
      </div>
      <div className="relative w-full shrink-0 bleed-bar flex flex-col gap-[8px] items-start pt-[12px] pb-[24px] pr-[20px] pl-[20px] bg-surface-sheet outline-[1px] outline-solid -outline-offset-[1px] outline-border-default">
        <div className="relative w-full shrink-0 flex gap-[12px] justify-start items-center">
          <Button
            v="primary-default-full-5"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['تحميل PDF']}
            a={[
              [
                set('toast/title', 'بدأ التحميل'),
                set('toast/body', 'تلقى الملف في تطبيق الملفات.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
          <Button
            v="secondary-default-compact"
            className="relative flex-1 min-w-0 min-h-[48px]"
            t={['مشاركة']}
            a={[
              [
                set('toast/title', 'تم نسخ الرابط'),
                set('toast/body', 'الصقه في أي مكان لمشاركته.'),
                open('00c-shared-toastoverlay', 'fade'),
              ],
            ]}
          />
        </div>
      </div>
    </Screen>
  );
}
