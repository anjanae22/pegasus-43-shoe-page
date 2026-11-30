import "./globals.css";

export const metadata = {
  title: "Nike Pegasus 43 – Black/White-Volt",
};

// width=device-width + initialScale 1 means the page renders at real phone
// width, so there is no pinching. Zoom is left enabled for accessibility.
export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
