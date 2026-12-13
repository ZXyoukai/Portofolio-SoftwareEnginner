interface PathRowProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function PathRow({ id, title, children }: Readonly<PathRowProps>) {
  return (
    <div className="grid gap-x-16 gap-y-4 border-t border-border py-9 text-fg-base lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <h3 id={`path-${id}`} className="font-display text-heading text-balance">
        {title}
      </h3>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
