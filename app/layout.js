import './globals.css';

export const metadata = {
  title: 'HOSHtech 3.0',
  description: 'Building Smarter Digital Experiences'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}