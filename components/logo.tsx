import Image from "next/image"

export default function Logo({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <Image
      src="/securabox-symbol.png"
      alt="SecuraBOX"
      width={size}
      height={size}
      className={`object-contain ${className}`}
    />
  )
}
