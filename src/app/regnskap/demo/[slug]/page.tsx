import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_CONFIG } from '@/config/site';
import {
  ACCOUNTING_TEMPLATES,
  getAccountingTemplateBySlug,
} from '@/data/regnskapMaler';
import FullscreenDemoClient from '@/components/regnskap/FullscreenDemoClient';

export function generateStaticParams() {
  return ACCOUNTING_TEMPLATES.map((tpl) => ({ slug: tpl.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = getAccountingTemplateBySlug(slug);
  if (!demo) {
    return { title: 'Demo ikke funnet' };
  }

  return {
    title: `Demo: ${demo.templateName} – Nettside for regnskapskontor`,
    description: `${demo.summary} Se live-demo av ${demo.templateName} fra ${SITE_CONFIG.siteName}.`,
    alternates: {
      canonical: `https://${SITE_CONFIG.displayDomain}/regnskap/demo/${demo.slug}`,
    },
  };
}

export default async function RegnskapDemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = getAccountingTemplateBySlug(slug);

  if (!demo) {
    notFound();
  }

  return <FullscreenDemoClient demo={demo} />;
}
