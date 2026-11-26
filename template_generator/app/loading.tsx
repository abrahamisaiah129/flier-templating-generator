import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading PropKit"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F4F9F9]"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="propkit-splash-logo">
          <Image
            src="/propkit-logo.png"
            alt="PropKit"
            width={138}
            height={105}
            priority
            className="h-24 w-auto object-contain"
          />
        </div>
        <div className="propkit-splash-loader" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
