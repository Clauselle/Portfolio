const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="font-mono text-sm text-muted-foreground">
          {"<"} Built with <span className="text-primary">React</span> + <span className="text-secondary">Tailwind</span> {"/>"}
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          © {new Date().getFullYear()} Clauselle RATOVOARISOA. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;