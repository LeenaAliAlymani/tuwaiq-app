/** 30c-Trainee-Assignment-AttachMenu-Overlay — Figma 784:19417 */
import { Screen, Symbol, Tap } from '../ui';
import { close } from '../lib/actions';

export default function Screen30cTraineeAssignmentAttachmenuOverlay() {
  return (
    <Screen name="30c-trainee-assignment-attachmenu-overlay" minHeight={101} overlay popover={[238, 140]} className="">
      <Tap className="absolute inset-x-0 inset-y-0 flex flex-col items-center pt-[10px] pb-[10px]" dir="ltr" on={[close()]}>
        <div className="absolute inset-x-0 inset-y-0">
          <div
            className="absolute inset-x-0 inset-y-0 bg-ios-material/86 rounded-[34px] backdrop-blur-[12px] overflow-hidden"
            style={{ boxShadow: '0px 8px 48px 0px #00000040' }}
          />
        </div>
        <div className="relative w-full shrink-0 flex flex-col items-center pr-[16px] pl-[16px]">
          <div className="relative w-full shrink-0 flex gap-[6px] items-center pr-[8px] pl-[6px]">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-center">
              <span className="w-[28px] shrink-0 grid place-items-center text-ios-label">
                <Symbol name="image" size={18.36} />
              </span>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] justify-center items-start pt-[10px] pb-[10px]">
                <p className="w-full shrink-0 text-left font-system text-[17px] font-normal leading-[20px] text-ios-label tracking-[-0.43px]">
                  Photo Library
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[6px] items-center pr-[8px] pl-[6px]">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-center">
              <span className="w-[28px] shrink-0 grid place-items-center text-ios-label">
                <Symbol name="camera" size={18.36} />
              </span>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] justify-center items-start pt-[10px] pb-[10px]">
                <p className="w-full shrink-0 text-left font-system text-[17px] font-normal leading-[20px] text-ios-label tracking-[-0.43px]">
                  Take Photo or Video
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full shrink-0 flex gap-[6px] items-center pr-[8px] pl-[6px]">
            <div className="relative flex-1 min-w-0 flex gap-[8px] items-center">
              <span className="w-[28px] shrink-0 grid place-items-center text-ios-label">
                <Symbol name="folder" size={18.36} />
              </span>
              <div className="relative flex-1 min-w-0 flex flex-col gap-[2px] justify-center items-start pt-[10px] pb-[10px]">
                <p className="w-full shrink-0 text-left font-system text-[17px] font-normal leading-[20px] text-ios-label tracking-[-0.43px]">
                  Choose Files
                </p>
              </div>
            </div>
          </div>
        </div>
      </Tap>
    </Screen>
  );
}
