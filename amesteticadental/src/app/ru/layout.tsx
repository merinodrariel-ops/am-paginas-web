import HtmlLangSetter from "@/components/HtmlLangSetter";
import CyrillicSerif from "@/components/CyrillicSerif";

export default function RuLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HtmlLangSetter lang="ru" />
      <CyrillicSerif />
      {children}
    </>
  );
}
