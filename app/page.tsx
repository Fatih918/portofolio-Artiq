import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { HomePage } from "@/components/home-page";

export default function Page() {
  return (
    <>
      <SiteNav />
      <HomePage />
      <SiteFooter />
    </>
  );
}