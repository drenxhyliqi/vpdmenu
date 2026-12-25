import Image from "next/image";

/**
 * Covers the page when the menu is first opened, then fades out.
 * It is timed in CSS only, so it can never get stuck if a script fails to load.
 */
export function LoadingScreen() {
  return (
    <div className="loading" aria-hidden="true">
      <Image
        src="/images/logo.webp"
        alt=""
        width={325}
        height={480}
        sizes="140px"
        preload
        fetchPriority="high"
      />
      <span className="loading-line" />
    </div>
  );
}
