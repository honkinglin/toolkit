import Image from 'next/image';

interface LogoProps {
  width?: number;
  height?: number;
}

export function Logo({ width = 32, height = 32 }: LogoProps) {
  return (
    <>
      <Image src="/logo.svg" alt="" width={width} height={height} className="dark:hidden" />
      <Image
        src="/logo-white.svg"
        alt=""
        width={width}
        height={height}
        className="hidden dark:block"
      />
    </>
  );
}
