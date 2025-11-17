import './styles/globals.css'; // Adjust path if necessary
import { ConfigProvider } from 'antd';

export const metadata = {
  title: 'Assignment 18: Tabs & Collapse',
  description: 'Ant Design components demonstration in Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider> 
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
}