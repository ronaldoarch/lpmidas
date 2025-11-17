// Tipagem para Meta Pixel (Facebook Pixel)
interface Window {
  fbq?: (
    type: 'track' | 'trackCustom',
    eventName: string,
    parameters?: Record<string, any>
  ) => void;
  _fbq?: any;
}

