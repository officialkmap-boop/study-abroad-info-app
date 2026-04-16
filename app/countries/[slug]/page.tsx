import { redirect } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CountryRedirectPage({ params }: PageProps) {
  const { slug } = await params;
  redirect(`/destinations/${slug}`);
}
