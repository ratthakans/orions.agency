import FieldPlate from "@/components/FieldPlate";
import Picture, { type PictureData } from "@/components/Picture";
import type { Terrain } from "@/data/practice";

/** A field photograph, or the drawn plate holding its place until it arrives.
 *  Fills a positioned parent. */
const FieldImage = ({ image, terrain, alt, pending = "Frame pending" }: { image?: PictureData; terrain: Terrain; alt: string; pending?: string }) =>
  image ? (
    <Picture data={image} alt={alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
  ) : (
    <>
      <FieldPlate terrain={terrain} className="absolute inset-0 w-full h-full" />
      <span className="absolute left-3 top-3 z-[3] font-mono text-[10px] tracking-[0.16em] uppercase text-foreground/80 bg-background/80 px-2 py-1">
        {pending}
      </span>
    </>
  );

export default FieldImage;
