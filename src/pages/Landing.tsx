import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { FolderOpen, Lock, Upload, Share2 } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 px-4 sm:py-32">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="mb-6 text-5xl font-bold text-primary-foreground sm:text-6xl md:text-7xl">
              CheatEverywhere
            </h1>
            <p className="mb-8 text-xl text-primary-foreground/90 sm:text-2xl">
              Create secure rooms. Upload & access files — no signup.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link to="/create">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  <FolderOpen className="mr-2 h-5 w-5" />
                  Create a Room
                </Button>
              </Link>
              <Link to="/open">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 sm:w-auto"
                >
                  <Lock className="mr-2 h-5 w-5" />
                  Open a Room
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="pointer-events-none absolute top-0 left-0 h-full w-full overflow-hidden opacity-10">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary-foreground blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-secondary blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-3"
          >
            <div className="rounded-xl bg-gradient-card p-8 shadow-soft">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Easy Upload</h3>
              <p className="text-muted-foreground">
                Drag and drop your files or click to upload. Support for images, PDFs, DOCX, and text files.
              </p>
            </div>

            <div className="rounded-xl bg-gradient-card p-8 shadow-soft">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Password Protected</h3>
              <p className="text-muted-foreground">
                Your rooms are secured with passwords. Only those with credentials can access your content.
              </p>
            </div>

            <div className="rounded-xl bg-gradient-card p-8 shadow-soft">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Share2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Quick Share</h3>
              <p className="text-muted-foreground">
                Generate QR codes and shareable links instantly. Perfect for classrooms and study groups.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              © 2024 RoomShare. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/report" className="text-sm text-muted-foreground hover:text-foreground">
                Report
              </Link>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
