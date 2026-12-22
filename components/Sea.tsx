import Image, { type StaticImageData } from "next/image";

type Props = { photo: StaticImageData; sizes: string; preload?: boolean };

export function Sea({ photo, sizes, preload = false }: Props) {
  return (
    <div className="sea" aria-hidden="true">
      <Image
        src={photo}
        alt=""
        fill
        sizes={sizes}
        placeholder="blur"
        preload={preload}
      />
    </div>
  );
}
