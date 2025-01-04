import {
  ClerkProvider
} from "@clerk/nextjs";
import "./globals.css";
import PageHader from "@/components/PageHader";
import PageFooter from "@/components/PageFooter";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <PageHader />
          {children}
          <PageFooter />
        </body>
      </html>
    </ClerkProvider>
  );
}
