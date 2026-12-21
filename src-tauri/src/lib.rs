use tauri::{WebviewUrl, WebviewWindowBuilder};

const INIT_EXTERNAL_LINKS: &str = r#"
(function () {
  if (window.__oshigotoWinExtLinks) return;
  window.__oshigotoWinExtLinks = true;
  var ALLOWED_IN_APP = /(^|\.)(oshigoto\.p-e\.kr|schedule-11x\.pages\.dev|maeri102-schedule\.firebaseapp\.com|accounts\.google\.com|discord\.com|googleapis\.com|gstatic\.com)$/i;
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!/^https?:\/\//i.test(href)) return;
    try {
      var u = new URL(href, window.location.href);
      if (ALLOWED_IN_APP.test(u.hostname)) return;
      if (a.target === '_blank' || u.origin !== window.location.origin) {
        ev.preventDefault();
        ev.stopPropagation();
        window.location.assign(u.href);
      }
    } catch (e) {}
  }, true);
})();
"#;

fn is_in_app_host(host: &str) -> bool {
    let h = host.to_ascii_lowercase();
    let allowed = [
        "oshigoto.p-e.kr",
        "schedule-11x.pages.dev",
        "maeri102-schedule.firebaseapp.com",
        "accounts.google.com",
        "discord.com",
        "googleapis.com",
        "gstatic.com",
    ];
    allowed.iter().any(|d| h == *d || h.ends_with(&format!(".{}", d)))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let start_url: tauri::Url = "https://oshigoto.p-e.kr".parse()?;
            WebviewWindowBuilder::new(app, "main", WebviewUrl::External(start_url))
                .title("오시고토")
                .inner_size(1080.0, 780.0)
                .min_inner_size(420.0, 600.0)
                .resizable(true)
                .center()
                .initialization_script(INIT_EXTERNAL_LINKS)
                .on_navigation(|url| {
                    let scheme = url.scheme();
                    if scheme != "http" && scheme != "https" {
                        return true;
                    }
                    if let Some(host) = url.host_str() {
                        if is_in_app_host(host) {
                            return true;
                        }
                    }
                    let _ = tauri_plugin_opener::open_url(url.as_str(), None::<&str>);
                    false
                })
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("오시고토 실행 중 오류가 발생했어요.");
}
