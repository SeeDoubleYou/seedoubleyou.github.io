// The parts of the hCaptcha browser API that the contact form uses.
interface HCaptchaRenderOptions {
  sitekey: string;
  theme?: 'light' | 'dark';
  size?: 'normal' | 'compact' | 'invisible';
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
}

interface HCaptcha {
  render(container: HTMLElement, options: HCaptchaRenderOptions): string;
  reset(widgetId?: string): void;
  remove(widgetId?: string): void;
}

interface Window {
  hcaptcha?: HCaptcha;
  __onHCaptchaLoad?: () => void;
}
