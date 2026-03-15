import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { format } from 'date-fns';

export const generateCertificate = async (registration, event) => {
  // Create a temporarily hidden DOM element for the certificate styling
  const certDiv = document.createElement('div');
  
  // High quality rendering dimensions
  const width = 1122; // A4 width at 96 PPI landscape
  const height = 793; // A4 height at 96 PPI landscape

  certDiv.style.width = `${width}px`;
  certDiv.style.height = `${height}px`;
  certDiv.style.position = 'absolute';
  certDiv.style.left = '-9999px';
  certDiv.style.top = '-9999px';
  certDiv.style.backgroundColor = '#ffffff';
  
  // Premium Certificate styling
  certDiv.innerHTML = `
    <div style="padding: 40px; height: 100%; box-sizing: border-box;">
      <div style="border: 8px solid #2563eb; height: 100%; padding: 40px; text-align: center; position: relative; background: radial-gradient(circle, #ffffff 0%, #eff6ff 100%);">
        
        <div style="position: absolute; top: 40px; left: 60px;">
          <h2 style="color: #1e3a8a; font-family: sans-serif; font-size: 24px; margin: 0;">GATE College</h2>
        </div>
        
        <div style="margin-top: 60px;">
          <h1 style="color: #1e3a8a; font-family: serif; font-size: 64px; letter-spacing: 4px; margin-bottom: 20px;">CERTIFICATE</h1>
          <h3 style="color: #3b82f6; font-family: sans-serif; font-size: 24px; letter-spacing: 8px; font-weight: 400; margin-top: 0;">OF PARTICIPATION</h3>
        </div>
        
        <div style="margin-top: 60px;">
          <p style="color: #64748b; font-family: sans-serif; font-size: 18px; text-transform: uppercase;">This is to certify that</p>
          <h2 style="color: #0f172a; font-family: serif; font-size: 48px; border-bottom: 2px solid #cbd5e1; display: inline-block; padding: 0 40px 10px; margin: 20px 0;">
            ${registration.name}
          </h2>
        </div>
        
        <div style="margin-top: 30px; padding: 0 100px;">
          <p style="color: #334155; font-family: sans-serif; font-size: 20px; line-height: 1.6;">
            has actively participated in the event <strong>${event.title}</strong><br/>
            held on <strong>${format(new Date(event.date), 'PPPP')}</strong> at GATE Campus.
          </p>
        </div>
        
        <div style="position: absolute; bottom: 80px; width: 100%; left: 0; display: flex; justify-content: space-around; padding: 0 100px; box-sizing: border-box;">
          <div style="text-align: center;">
            <div style="border-bottom: 2px solid #0f172a; width: 200px; margin-bottom: 10px; padding-bottom: 10px;">
              <span style="font-family: 'Brush Script MT', cursive; font-size: 32px; color: #1e3a8a;">${event.organizerName || 'Organizer'}</span>
            </div>
            <p style="color: #64748b; font-family: sans-serif; font-size: 16px; margin: 0;">Event Organizer</p>
          </div>
          
          <div style="text-align: center;">
            <div style="border-bottom: 2px solid #0f172a; width: 200px; margin-bottom: 10px; height: 46px; display: flex; align-items: end; justify-content: center;">
              <span style="font-family: serif; font-size: 24px; font-style: italic;">GATE Admin</span>
            </div>
            <p style="color: #64748b; font-family: sans-serif; font-size: 16px; margin: 0;">College Principal</p>
          </div>
        </div>
        
        <!-- Decorative subtle logo or watermark can go here -->
      </div>
    </div>
  `;
  
  document.body.appendChild(certDiv);
  
  try {
    const canvas = await html2canvas(certDiv, {
      scale: 2, // higher resolution
      useCORS: true,
      logging: false,
    });
    
    const imgData = canvas.toDataURL('image/png');
    
    // A4 Landscape dimensions in mm
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });
    
    pdf.addImage(imgData, 'PNG', 0, 0, 297, 210);
    pdf.save(`${event.title.replace(/\s+/g, '_')}_Certificate.pdf`);
    
    return true;
  } catch (error) {
    console.error("Error generating certificate", error);
    throw new Error("Failed to generate certificate PDF");
  } finally {
    document.body.removeChild(certDiv);
  }
};
