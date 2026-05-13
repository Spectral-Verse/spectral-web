export class AnalyticsClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  public async getVaults() {
    const res = await fetch(`${this.baseUrl}/v1/vaults`);
    return res.json();
  }

  public async getAnalytics() {
    const res = await fetch(`${this.baseUrl}/v1/analytics`);
    return res.json();
  }
}
