import { forwardRef, type AnchorHTMLAttributes } from 'react';

const Link = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(
  ({ className, children, ...props }, ref) => (
    <a ref={ref} className={className} {...props}>
      {children}
    </a>
  )
);

Link.displayName = 'Link';

export default Link;
