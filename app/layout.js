import './globals.css';

export const metadata = {
  title: 'World Countries',
  description: 'Explora países del mundo usando la API REST Countries',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <header className="header">
          <div className="container">
            <div className="header__inner">
              <a href="/" className="header__title">
                Where in the world?
              </a>
            </div>
          </div>
        </header>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
