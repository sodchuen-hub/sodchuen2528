import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PolicyArticle } from "@/components/site/policy-article";
import { getPolicy, localizePolicy } from "@/lib/policies";

const policy = getPolicy("shipping");

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const localized = localizePolicy(policy, locale);
  return { title: localized.title, description: localized.summary };
}

export default async function ShippingPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PolicyArticle policy={policy} locale={locale} />;
}
