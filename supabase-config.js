// Configuração do Supabase para o site e Backoffice (/admin.html)
// Preencha com o Project URL e a anon public key do seu projeto Supabase:
// Supabase Dashboard -> Project Settings -> API
window.GOLDENCLUB_SUPABASE = {
  url: 'https://ddcqdleqdtfxwtdcbskb.supabase.co',
  anonKey: 'sb_publishable_H-d5uTR6BBa02kYKUH_JHQ_C_wgqBn-'
};

window.getGoldenClubSupabase = function () {
  const cfg = window.GOLDENCLUB_SUPABASE;
  if (!cfg || !cfg.url || !cfg.anonKey || !window.supabase) {
    return null;
  }
  if (!window._goldenClubSupabaseClient) {
    window._goldenClubSupabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
  }
  return window._goldenClubSupabaseClient;
};
