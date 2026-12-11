import Link from 'next/link';
import { Badge } from '../ui/badge';
import { Link2, ExternalLink } from 'lucide-react';

export const SectionHeader = (props: {
  title: string;
  href?: string;
  hrefTitle?: string;
}) => {
  const { title, href, hrefTitle } = props;

  return (
    <div className='flex items-center justify-between'>
      <a href={`#${title}`} className='flex items-center gap-4 flex-1 min-w-0'>
        <Badge variant={'outline'} className='text-2xl' asChild>
          <h2 className='m-0'>
            <span className='text-primary font-semibold'>@</span>
            <span className='text-white inline-flex items-center gap-2'>
              {title} <Link2 aria-hidden />
            </span>
          </h2>
        </Badge>
        <div className='h-[1px] w-[25%] bg-primary shrink-0' />
      </a>
      {href && hrefTitle && (
        <Link href={href} className='text-primary hover:underline shrink-0'>
          <span className='flex items-center gap-2'>{hrefTitle} <ExternalLink aria-hidden /></span>
        </Link>
      )}
    </div>
  );
};
