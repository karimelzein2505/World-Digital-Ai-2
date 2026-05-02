import Image from "next/image";

export type Platform = "facebook" | "instagram" | "snapchat" | "meta" | "google" | "tiktok";

type Config = {
  src: string;
  imgClass: string;
  wrapClass: string;
  wrapStyle?: React.CSSProperties;
};

const PLATFORM_CONFIG: Record<Platform, Config> = {
  facebook: {
    src: "/icons/facebook.jpeg",
    imgClass: "w-full h-full object-cover scale-[1.05]",
    wrapClass: "overflow-hidden",
  },
  instagram: {
    src: "/icons/instagram.jpeg",
    imgClass: "w-full h-full object-cover scale-[1.08]",
    wrapClass: "overflow-hidden",
  },
  snapchat: {
    src: "/icons/snapchat.jpeg",
    imgClass: "w-full h-full object-cover scale-[1.35]",
    wrapClass: "overflow-hidden",
    wrapStyle: { background: "#FFFC00" },
  },
  meta: {
    src: "/icons/meta.png",
    imgClass: "w-full h-full object-contain",
    wrapClass: "",
    wrapStyle: { background: "white", padding: "8px" },
  },
  google: {
    src: "/icons/google.webp",
    imgClass: "w-full h-full object-cover scale-[1.03]",
    wrapClass: "overflow-hidden",
  },
  tiktok: {
    src: "/icons/tiktok.jpeg",
    imgClass: "w-full h-full object-cover scale-[1.05]",
    wrapClass: "overflow-hidden",
  },
};

type PlatformIconProps = {
  platform: Platform;
  size?: number;
  rounded?: string;
  className?: string;
  style?: React.CSSProperties;
};

export function PlatformIcon({
  platform,
  size = 48,
  rounded = "rounded-2xl",
  className = "",
  style = {},
}: PlatformIconProps) {
  const { src, imgClass, wrapClass, wrapStyle } = PLATFORM_CONFIG[platform];

  return (
    <div
      className={`shrink-0 ${rounded} ${wrapClass} ${className}`}
      style={{
        width: size,
        height: size,
        minWidth: size,
        ...(wrapStyle ?? {}),
        ...style,
      }}
    >
      <Image
        src={src}
        alt={`${platform} logo`}
        width={size}
        height={size}
        className={imgClass}
        style={{ display: "block" }}
      />
    </div>
  );
}
