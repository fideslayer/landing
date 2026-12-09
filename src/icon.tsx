type IconProperties = {
  src: string;
  width: number;
  height: number;
};

// Icons are CSS masks, so they take the current text color (ink or paper).
export function Icon({ src, width, height }: IconProperties) {
  const mask = `url("${src}")`;
  return (
    <span
      aria-hidden="true"
      className="icon"
      style={{ width, height, maskImage: mask, WebkitMaskImage: mask }}
    />
  );
}
