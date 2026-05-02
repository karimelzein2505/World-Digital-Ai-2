import Image from "next/image";

export type Platform =
  | "facebook" | "instagram" | "snapchat" | "meta" | "google"
  | "tiktok" | "x" | "linkedin" | "youtube" | "youtube_shorts";

type Config = {
  src: string;
  imgClass: string;
  wrapClass: string;
  wrapStyle?: React.CSSProperties;
};

const PLATFORM_CONFIG: Record<Platform, Config> = {
  facebook: {
    src: "/icons/facebook.jpeg",
    imgClass: "w-full h-full object-cover scale-[1.1]",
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
    imgClass: "w-[70%] h-[70%] object-contain",
    wrapClass: "flex items-center justify-center",
    wrapStyle: { background: "white" },
  },
  google: {
    src: "/icons/google.webp",
    imgClass: "w-full h-full object-cover scale-[1.03]",
    wrapClass: "overflow-hidden",
  },
  tiktok: {
    src: "/icons/tiktok.jpeg",
    imgClass: "w-full h-full object-cover scale-[1.1]",
    wrapClass: "overflow-hidden",
  },
  x: {
    src: "/icons/x.png",
    imgClass: "w-full h-full object-cover scale-[1.05]",
    wrapClass: "overflow-hidden",
  },
  linkedin: {
    src: "/icons/linkedin.png",
    imgClass: "w-full h-full object-cover",
    wrapClass: "overflow-hidden",
  },
  youtube: {
    src: "/icons/youtube.png",
    imgClass: "w-full h-full object-cover",
    wrapClass: "overflow-hidden",
  },
  youtube_shorts: {
    src: "/icons/youtube-shorts.png",
    imgClass: "w-full h-full object-cover",
    wrapClass: "overflow-hidden",
  },
};

type PlatformIconProps = {
  platform: string;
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
  const cfg = PLATFORM_CONFIG[platform as Platform];
  if (!cfg) return null;
  const { src, imgClass, wrapClass, wrapStyle } = cfg;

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
