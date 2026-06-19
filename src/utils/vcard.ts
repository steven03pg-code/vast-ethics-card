/**
 * vCard 3.0 formatting helper and download synchronizer
 * Optimized for iPhone (iOS) and Android Chrome compatibility
 */

export const generateVCard = (): string => {
  const vcardParts = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:Steven Muratcea',
    'N:Muratcea;Steven;;;',
    'ORG:No Low Studio',
    'TITLE:Founder & Builder of Vast',
    'TEL;TYPE=CELL,VOICE;VALUE=uri:tel:+1-519-496-8341',
    'EMAIL;TYPE=PREF,INTERNET:steven@nolow.life',
    'URL;TYPE=WORK:https://vast.nolow.life',
    'URL;TYPE=LINKEDIN:https://www.linkedin.com/in/smuratcea/',
    'NOTE:Building Vast - your vegan assistant for everything. Connect on Telegram/WhatsApp at +15194968341. Met at AVA Summit 2026.',
    'REV:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
    'END:VCARD'
  ];
  return vcardParts.join('\r\n');
};

/**
 * Triggers the browser to download the compiled vCard file.
 * Handles Blob URL object creation and memory cleanups correctly.
 */
export const downloadVCard = (): boolean => {
  try {
    const vcardContent = generateVCard();
    const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8;' });
    
    // Check if navigator.msSaveBlob is available (IE/Edge legacy)
    const nav = window.navigator as any;
    if (nav.msSaveOrOpenBlob) {
      nav.msSaveOrOpenBlob(blob, 'Steven_Muratcea.vcf');
      return true;
    }

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Steven_Muratcea.vcf';
    
    // Append to body, trigger click, and cleanup
    document.body.appendChild(link);
    link.click();
    
    // Small delay for browser context download triggers before removal
    setTimeout(() => {
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }, 100);
    
    return true;
  } catch (error) {
    console.error('Failed to export vCard:', error);
    return false;
  }
};
