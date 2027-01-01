import attendance from "../assets/attendance.webp";
import defectClasses from "../assets/defect-classes.webp";
import iclabs from "../assets/iclabs.webp";
import ppsbr from "../assets/ppsbr.webp";
import splitBill from "../assets/split-bill.webp";
import steel from "../assets/steel.webp";
import type { CoverName } from "../data/types";

// `top` keeps the page header visible when a tall screenshot is cropped.
const covers: Record<CoverName, { src: string; alt: string; top?: boolean }> = {
  iclabs: { src: iclabs, alt: "Home page of the ICLabs room booking website", top: true },
  steel: { src: steel, alt: "Two steel defects shown before and after noise reduction and contrast enhancement" },
  splitBill: { src: splitBill, alt: "Three Split Bill screens: welcome, join a group, and shared expenses" },
  attendance: { src: attendance, alt: "Admin home screen of the attendance app, with four colourful menu cards", top: true },
  ppsbr: { src: ppsbr, alt: "Course page of the PPSBR Makkareso website, listing four skills courses", top: true },
  compare: { src: defectClasses, alt: "Six types of steel surface defect, from crazing to scratches" },
};

export function Cover({ name }: { name: CoverName }) {
  const { src, alt, top } = covers[name];
  return <img src={src} alt={alt} loading="lazy" className={`size-full object-cover ${top ? "object-top" : ""}`} />;
}
