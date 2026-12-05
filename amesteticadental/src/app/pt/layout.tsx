import HtmlLangSetter from "@/components/HtmlLangSetter";

export default function PtLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HtmlLangSetter lang="pt-BR" />
      {children}
    </>
  );
}
