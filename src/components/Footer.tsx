import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-muted border-t border-border py-6">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Islam Saeed Said. All rights reserved.
          </p>
          <p className="flex items-center gap-2 text-muted-foreground text-sm">
            Made with
            <Heart className="w-4 h-4 text-destructive fill-destructive" />
            using React & TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
