export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-background via-card to-card border-t border-border shadow-inner">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 flex flex-col items-center">
        <div className="flex items-center gap-3 mb-3 animate-fade-in-up">
          <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="font-bold text-lg text-foreground tracking-wide">Hanif Dzakwan Rabbani</span>
          <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse"></span>
        </div>
        <p className="text-muted-foreground text-center text-sm sm:text-base animate-fade-in-up">
          © {new Date().getFullYear()} All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground mt-2 animate-fade-in-up">
          Built with <span className="text-primary font-semibold">Next.js</span> &amp; <span className="text-primary font-semibold">Tailwind CSS</span>
        </p>
      </div>
      {/* 
        Untuk menghindari error "client-only" pada Server Component,
        Hapus <style jsx global> dan gunakan animasi fade-in-up dari Tailwind (atau tambahkan ke tailwind.config.js).
        Jika belum ada, tambahkan animasi berikut ke tailwind.config.js:
        theme: {
          extend: {
            keyframes: {
              'fade-in-up': {
                '0%': { opacity: 0, transform: 'translateY(20px)' },
                '100%': { opacity: 1, transform: 'translateY(0)' },
              },
            },
            animation: {
              'fade-in-up': 'fade-in-up 0.7s cubic-bezier(.4,0,.2,1) both',
            },
          },
        }
      */}
    </footer>
  )
}
