import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = { title: 'Attendance System', description: 'Employee Attendance Management' }

export default function RootLayout({ children }) {
  
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
