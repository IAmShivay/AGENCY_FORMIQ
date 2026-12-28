import type { Metadata } from 'next';
import AIAgentsProcess from "@/components/aiml";
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'AI Agents & Machine Learning',
  description:
    'Custom AI agents, machine learning models and workflow automation that streamline operations and unlock new capabilities for growing businesses.',
  path: '/agents',
});

export default function AIAgentsPage() {
    return <AIAgentsProcess />;
}