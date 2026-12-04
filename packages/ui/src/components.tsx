import type { ButtonHTMLAttributes, ReactNode } from 'react';
export function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`hi-button ${className}`} {...props}/>;
}
export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="hi-panel"><h2>{title}</h2>{children}</section>;
}
