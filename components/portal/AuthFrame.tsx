export function AuthFrame({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="auth-center">
      <section className="auth-card narrow">
        <h1 className="section-title" style={{ textAlign: 'center', marginBottom: 28, textDecoration: 'underline' }}>{title}</h1>
        {children}
      </section>
    </div>
  );
}
