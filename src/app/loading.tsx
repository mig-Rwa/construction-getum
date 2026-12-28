import Image from 'next/image';

export default function Loading() {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-logo">
        <Image
          src="/images/logo-getum.png"
          alt=""
          width={798}
          height={510}
          priority
        />
      </div>
      <span className="loading-label">Loading GETUM Supply</span>
    </div>
  );
}