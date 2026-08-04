import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { PolicyArticle } from "@/components/site/policy-article";
import { getPolicy, localizePolicy } from "@/lib/policies";

const policy = getPolicy("returns");

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const localized = localizePolicy(policy, locale);
  return { title: localized.title, description: localized.summary };
}

export default async function ReturnsPolicyPage() {
  const locale = await getLocale();
  return <PolicyArticle policy={policy} locale={locale} />;
}
