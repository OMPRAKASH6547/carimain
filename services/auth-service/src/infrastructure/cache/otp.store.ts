import { CacheClient } from "@cariman/shared";

const OTP_PREFIX = "otp:";

export class OtpStore {
  constructor(private readonly cache: CacheClient) {}

  async saveOtp(phone: string, otp: string, ttlSeconds = 300): Promise<void> {
    await this.cache.set(`${OTP_PREFIX}${phone}`, otp, ttlSeconds);
  }

  async verifyOtp(phone: string, otp: string): Promise<boolean> {
    const stored = await this.cache.get(`${OTP_PREFIX}${phone}`);
    if (!stored || stored !== otp) return false;
    await this.cache.del(`${OTP_PREFIX}${phone}`);
    return true;
  }
}
