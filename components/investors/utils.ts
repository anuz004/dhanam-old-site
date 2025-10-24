// Analytics tracking functions
export const trackEvent = (eventName: string, eventData?: any) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, {
      event_category: 'Investor Relations',
      ...eventData
    });
  }
};

export const handleApplyNow = () => {
  trackEvent('ncd_apply_click', { button_location: 'hero' });
  // Redirect to application form or open modal
  window.open('/ncd-application', '_blank');
};

export const handleDownloadDocument = (documentType: string) => {
  trackEvent('document_download', { document_type: documentType });
  // Handle document download - implement actual download logic here
  console.log(`Downloading document: ${documentType}`);
};

export const handleContactClick = () => {
  trackEvent('contact_click', { contact_type: 'phone' });
};
