import '../styles/globals.css';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import { AuthProvider } from '../context/AuthContext';
import Script from 'next/script';

export const metadata = {
  title: 'DEGENPRO | Professional Crypto Terminal',
  description: 'Advanced real-time token tracking platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className="bg-background text-white antialiased">
        <AuthProvider>
          <div className="flex">
            <Sidebar />
            <div className="flex-1 ml-20 lg:ml-64 min-h-screen flex flex-col">
              <Header />
              <main className="flex-1 p-8">{children}</main>
            </div>
          </div>
        </AuthProvider>
<Script 
          src="https://terminal.jup.ag/main-v2.js" 
          strategy="afterInteractive" 
        />
              </body>
    </html>
  );
}