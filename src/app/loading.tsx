import Image from "next/image";

export default function Loading() {
  return (
    <main
      role='status'
      aria-live='polite'
      className='flex min-h-full flex-col items-center justify-center bg-background px-6 text-foreground'
    >
      <div className='flex items-center gap-3'>
        <Image
          src='/logo.svg'
          alt='Automation'
          width={50}
          height={33}
          priority
          style={{ height: "auto" }}
        />
        <span className='text-base font-semibold tracking-tight'>
          Automation
        </span>
      </div>
      <div
        aria-hidden='true'
        className='mt-10 size-9 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary'
      />
      <p className='mt-5 text-sm font-medium'>Preparing your workspace</p>
      <p className='mt-1 text-sm text-muted-foreground'>
        Please wait while everything loads.
      </p>
      <span className='sr-only'>Loading page</span>
    </main>
  );
}
