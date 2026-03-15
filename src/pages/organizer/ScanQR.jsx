import React, { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { markAttendanceByQR } from '../../services/events';
import { Camera, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ScanQR = () => {
  const [scanResult, setScanResult] = useState(null);
  const [scanError, setScanError] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Initialize Scanner on mount
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    );

    scanner.render(onScanSuccess, onScanFailure);

    function onScanSuccess(decodedText) {
      scanner.pause();
      handleScannedData(decodedText, scanner);
    }

    function onScanFailure(error) {
      // Handle continuous scan failures silently
    }

    return () => {
      scanner.clear().catch(error => console.error("Failed to clear html5QrcodeScanner. ", error));
    };
  }, []);

  const handleScannedData = async (qrData, scanner) => {
    setIsProcessing(true);
    setScanResult(null);
    setScanError(null);

    try {
      const result = await markAttendanceByQR(qrData);
      setScanResult(result);
      toast.success('Attendance marked successfully');
    } catch (error) {
      setScanError(error.message || "Invalid Ticket");
      toast.error(error.message || "Invalid Ticket");
    } finally {
      setIsProcessing(false);
      setTimeout(() => {
        if (scanner) {
          scanner.resume();
          resumeScanning();
        }
      }, 4000);
    }
  };

  const resumeScanning = () => {
    setScanResult(null);
    setScanError(null);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-secondary-900">Scan Tickets</h1>
        <p className="text-secondary-500 mt-1">Scan participant QR codes to mark attendance.</p>
      </div>

      <div className="bg-white rounded-xl shadow-soft border border-secondary-100 overflow-hidden">
        <div className="p-6 border-b border-secondary-100 bg-secondary-50 flex items-center justify-center gap-2">
          <Camera className="text-primary-600" />
          <span className="font-semibold text-secondary-800">Camera Active</span>
        </div>
        
        <div className="p-6">
          <div id="qr-reader" className="w-full mx-auto" style={{ maxWidth: '400px' }}></div>
          
          {isProcessing && (
            <div className="mt-6 p-4 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center gap-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              Processing ticket...
            </div>
          )}

          {scanResult && !isProcessing && (
            <div className="mt-6 p-4 rounded-lg bg-green-50 border border-green-200">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-green-800 text-lg">Access Granted</h3>
                  <p className="text-green-700 mt-1">Attendance marked for {scanResult.registration?.name || 'Participant'}.</p>
                </div>
              </div>
            </div>
          )}

          {scanError && !isProcessing && (
            <div className="mt-6 p-4 rounded-lg bg-red-50 border border-red-200">
              <div className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-red-800 text-lg">Access Denied</h3>
                  <p className="text-red-700 mt-1">{scanError}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScanQR;
