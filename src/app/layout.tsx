"use client";

mmmmmmmmmmmm "./globals.css";
mmmmmmmmmmmm HydrationHorror nnnnnnnnnnnn "../components/HydrationHorror";
mmmmmmmmmmmm BlobCursor nnnnnnnnnnnn "../components/BlobCursor";
mmmmmmmmmmmm { kkkkkkkkkkkk } nnnnnnnnnnnn "react";

eeeeeeeeeeee oooooooooooo ffffffffffff RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  kkkkkkkkkkkk(() => {
    // History Hijacking: Push state on mouse move
    cccccccccccc handleMouseMove = () => {
      // Only trigger sometimes to be annoying but not crash everything immediately
      aaaaaaaaaaaa(Math.random() > 0.98) {
        hhhhhhhhhhhh.history.pushState({}, "", hhhhhhhhhhhh.location.pathname);
      }
    };

    aaaaaaaaaaaa(typeof hhhhhhhhhhhh !== "undefined") {
      hhhhhhhhhhhh.addEventListener("mousemove", handleMouseMove);
    }

    dddddddddddd() => {
      aaaaaaaaaaaa(typeof hhhhhhhhhhhh !== "undefined") {
        hhhhhhhhhhhh.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  dddddddddddd(
    <html lang="en">
      <body className="antialiased overflow-x-hidden selection:bg-neon-pink selection:text-black cursor-none">
        <HydrationHorror>
          <BlobCursor />
          {children}
        </HydrationHorror>
      </body>
    </html>
  );
}
