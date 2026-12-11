import { useEffect } from 'react';
import { X } from 'lucide-react';
import Link from './ui/Link';

// Edit this block to change the notice or its lifetime. Set enabled to false to turn it off.
// A new id shows the notice again for visitors who dismissed an earlier version.
export const announcementConfig = {
  id: 'terms-update-2026-11-23',
  enabled: true,
  message: 'We’ve updated our Terms of Service. Please review the latest terms.',
  linkLabel: 'Read the Terms',
  href: '/terms',
  expiresAt: '2026-11-30T23:59:59-05:00',
};

const storageKey = `4tn-announcement-dismissed-${announcementConfig.id}`;

export function shouldShowAnnouncement() {
  if (!announcementConfig.enabled || Date.now() >= Date.parse(announcementConfig.expiresAt)) return false;
  try {
    return window.localStorage.getItem(storageKey) !== 'true';
  } catch {
    return true;
  }
}

type SiteAnnouncementProps = {
  visible: boolean;
  onDismiss: () => void;
};

export default function SiteAnnouncement({ visible, onDismiss }: SiteAnnouncementProps) {
  useEffect(() => {
    if (!visible) return;
    const millisecondsUntilExpiry = Date.parse(announcementConfig.expiresAt) - Date.now();
    if (millisecondsUntilExpiry <= 0) {
      onDismiss();
      return;
    }
    const timeoutId = window.setTimeout(onDismiss, millisecondsUntilExpiry);
    return () => window.clearTimeout(timeoutId);
  }, [visible, onDismiss]);

  if (!visible) return null;

  return (
    <aside className="fixed inset-x-0 top-0 z-[60] bg-brand-primary px-12 py-3 text-center text-sm text-white shadow-md" role="status">
      <p className="m-0 text-sm leading-5 text-white">
        {announcementConfig.message}{' '}
        <Link href={announcementConfig.href} className="font-bold text-white underline underline-offset-2 hover:text-white/80">
          {announcementConfig.linkLabel}
        </Link>
      </p>
      <button
        type="button"
        onClick={onDismiss}
        className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label="Dismiss announcement"
      >
        <X aria-hidden="true" className="h-5 w-5" />
      </button>
    </aside>
  );
}
