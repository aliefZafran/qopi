"use client"

import { useEffect, useState } from "react"

export default function QRCodeDisplay() {
  const [qrImage, setQrImage] = useState<string>("")
  const [loading, setLoading] = useState(true)

  const customerPageUrl = typeof window !== "undefined" ? `${window.location.origin}/customer` : ""

  useEffect(() => {
    const generateQR = async () => {
      try {
        // Using QR code API from goqr.me (free, no authentication needed)
        const encodedUrl = encodeURIComponent(customerPageUrl)
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodedUrl}`
        setQrImage(qrUrl)
      } catch (error) {
        console.error("Failed to generate QR code:", error)
      } finally {
        setLoading(false)
      }
    }

    if (customerPageUrl) {
      generateQR()
    }
  }, [customerPageUrl])

  if (loading) {
    return <div className="text-center py-12 text-muted-foreground">Generating QR code...</div>
  }

  const handlePrint = () => {
    const printWindow = window.open("", "_blank")
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Qópi QR Code</title>
            <style>
              body { display: flex; justify-content: center; align-items: center; min-height: 100vh; font-family: sans-serif; }
              .container { text-align: center; }
              h1 { margin-bottom: 20px; }
              img { max-width: 100%; }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>Qópi - Order Here</h1>
              <img src="${qrImage}" alt="QR Code" />
            </div>
          </body>
        </html>
      `)
      printWindow.document.close()
      setTimeout(() => printWindow.print(), 250)
    }
  }

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = qrImage
    link.download = "qopi-qr-code.png"
    link.click()
  }

  return (
    <div className="max-w-md">
      <h2 className="text-xl font-bold mb-6">Event QR Code</h2>

      <div className="bg-white border-2 border-primary rounded-lg p-8 text-center mb-6">
        <img src={qrImage || "/placeholder.svg"} alt="QR Code" className="w-full h-auto" />
        <p className="mt-4 text-sm text-muted-foreground">Scan to order</p>
      </div>

      <div className="space-y-3">
        <button
          onClick={handlePrint}
          className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:opacity-90"
        >
          Print QR Code
        </button>
        <button
          onClick={handleDownload}
          className="w-full bg-secondary text-secondary-foreground py-3 rounded-lg font-medium hover:opacity-90"
        >
          Download QR Code
        </button>
      </div>

      <div className="mt-6 p-4 bg-secondary rounded-lg text-sm text-muted-foreground">
        <p className="font-medium mb-2">Instructions:</p>
        <ol className="list-decimal list-inside space-y-1">
          <li>Print or display the QR code at your event</li>
          <li>Guests scan to order directly</li>
          <li>Orders appear instantly on the Incoming list</li>
        </ol>
      </div>
    </div>
  )
}
