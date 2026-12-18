// Simulated response of the Atlas API (GET /api/dashboard) for the screenshots.
// Campaign names, clients and values are invented.
const campaign = (id, name, funnel, spend, clicks, conversions) => ({
  id,
  campaign_id: `demo-${id}`,
  name,
  objective: funnel === 'topo' ? 'OUTCOME_AWARENESS' : 'OUTCOME_LEADS',
  status: 'ACTIVE',
  funnel,
  spend,
  clicks,
  conversions,
  cpa: conversions ? +(spend / conversions).toFixed(2) : 0,
  ctr: +((clicks / (clicks * 62)) * 100).toFixed(2),
  roas: conversions ? +((conversions * 180) / spend).toFixed(2) : 0,
});

const campaigns = [
  campaign(1, '[Demo] Clínica Aurora · Leads · Conversão', 'fundo', 4210.5, 3120, 212),
  campaign(2, '[Demo] Loja Bússola · Remarketing 7d', 'fundo', 2890.0, 2410, 168),
  campaign(3, '[Demo] Escola Farol · Captação matrículas', 'meio', 3550.2, 4870, 131),
  campaign(4, '[Demo] Studio Ipê · Alcance região', 'topo', 1980.0, 1730, 22),
  campaign(5, '[Demo] Construtora Vale Fictício · Lançamento', 'meio', 5120.8, 5980, 149),
  campaign(6, '[Demo] Pet Lumen · Vendas catálogo', 'fundo', 2240.4, 2050, 97),
];

const spend = campaigns.reduce((s, c) => s + c.spend, 0);
const clicks = campaigns.reduce((s, c) => s + c.clicks, 0);
const conversions = campaigns.reduce((s, c) => s + c.conversions, 0);
const impressions = 1_284_300;
const reach = 498_700;

export const atlasDashboard = {
  data: {
    metrics: {
      performance: {
        cpa: +(spend / conversions).toFixed(2),
        conversion_rate: +((conversions / clicks) * 100).toFixed(2),
        roas: 3.42,
        pipeline: {
          impressions,
          clicks,
          conversions,
          impressions_to_clicks: +((clicks / impressions) * 100).toFixed(2),
          clicks_to_conversions: +((conversions / clicks) * 100).toFixed(2),
        },
        total_spend: spend,
        total_conversions: conversions,
      },
      reach: {
        frequency: 2.58,
        cpm: +((spend / impressions) * 1000).toFixed(2),
        reach,
        impressions,
        reach_to_impressions_ratio: +(reach / impressions).toFixed(4), // the UI multiplies by 100
      },
      funnel: {
        top: { spend: 1980, impressions: 412_000, reach: 238_000, cpm: 4.81, frequency: 1.73 },
        middle: { spend: 8671, clicks: 10_850, impressions: 498_300, ctr: 2.18, cpc: 0.8 },
        bottom: { spend: 9341, clicks: 7580, impressions: 374_000, conversions: 477, cpa: 19.58, roas: 4.1, ctr: 2.03, cpc: 1.23 },
      },
      general: {
        total_spend: spend,
        total_impressions: impressions,
        total_clicks: clicks,
        total_reach: reach,
        avg_cpc: +(spend / clicks).toFixed(2),
        avg_cpm: +((spend / impressions) * 1000).toFixed(2),
        avg_ctr: +((clicks / impressions) * 100).toFixed(2),
      },
    },
    bottlenecks: [
      {
        type: 'high_frequency',
        severity: 'warning',
        metric: 'Frequência',
        current_value: '4.1',
        threshold: '3.0',
        description: 'Frequência acima do ideal em uma campanha de alcance.',
        suggestion: 'Renovar criativos ou ampliar o público.',
        affected_campaigns: [4],
      },
    ],
    budget_pacing: {
      current_spend: spend,
      projected_spend: 34_100,
      total_budget: 35_000,
      days_elapsed: 18,
      days_total: 31,
      daily_average: +(spend / 18).toFixed(2),
      pacing_percentage: 57.2,
      time_percentage: 58.1,
      pacing_ratio: 0.98,
      status: 'on_track',
    },
    campaigns,
    total_accounts: 30,
    period: 'D30',
    platform: 'meta',
  },
};
