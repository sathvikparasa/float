// Tiny i18n table for the host app. Falls back to English.
const STRINGS = {
    en: {
        on: "The extension is on.", off: "The extension is off. Turn it on in Safari Settings → Extensions.",
        unknown: "Turn on Float in Safari Settings → Extensions.",
        ios: "Turn on Float in Settings → Apps → Safari → Extensions, and allow it on all websites.",
        step1: "Open any video in Safari.", step2: "Tap the Float icon in the toolbar (or the Extensions menu).",
        step3: "Or press ⌥⇧P (Option-Shift-P). Press again to exit.",
        openSettings: "Quit and Open Safari Settings…",
        privacy: "No data is collected, stored or sent anywhere.",
    },
    es: {
        on: "La extensión está activada.", off: "La extensión está desactivada. Actívala en Ajustes de Safari → Extensiones.",
        unknown: "Activa Float en Ajustes de Safari → Extensiones.",
        ios: "Activa Float en Ajustes → Apps → Safari → Extensiones y permítela en todos los sitios web.",
        step1: "Abre cualquier vídeo en Safari.", step2: "Toca el icono de Float en la barra (o en el menú Extensiones).",
        step3: "O pulsa ⌥⇧P (Opción-Mayús-P). Púlsalo otra vez para salir.",
        openSettings: "Salir y abrir Ajustes de Safari…",
        privacy: "No se recopila, guarda ni envía ningún dato.",
    },
    fr: {
        on: "L’extension est activée.", off: "L’extension est désactivée. Activez-la dans Réglages de Safari → Extensions.",
        unknown: "Activez Float dans Réglages de Safari → Extensions.",
        ios: "Activez Float dans Réglages → Apps → Safari → Extensions et autorisez-la sur tous les sites.",
        step1: "Ouvrez une vidéo dans Safari.", step2: "Touchez l’icône Float dans la barre d’outils (ou le menu Extensions).",
        step3: "Ou appuyez sur ⌥⇧P (Option-Maj-P). Appuyez à nouveau pour quitter.",
        openSettings: "Quitter et ouvrir les Réglages de Safari…",
        privacy: "Aucune donnée n’est collectée, stockée ni envoyée.",
    },
    de: {
        on: "Die Erweiterung ist aktiviert.", off: "Die Erweiterung ist deaktiviert. Aktiviere sie in Safari-Einstellungen → Erweiterungen.",
        unknown: "Aktiviere Float in Safari-Einstellungen → Erweiterungen.",
        ios: "Aktiviere Float unter Einstellungen → Apps → Safari → Erweiterungen und erlaube es auf allen Websites.",
        step1: "Öffne ein beliebiges Video in Safari.", step2: "Tippe auf das Float-Symbol in der Symbolleiste (oder im Erweiterungsmenü).",
        step3: "Oder drücke ⌥⇧P (Wahl-Umschalt-P). Erneut drücken zum Beenden.",
        openSettings: "Beenden und Safari-Einstellungen öffnen …",
        privacy: "Es werden keine Daten erfasst, gespeichert oder gesendet.",
    },
    it: {
        on: "L’estensione è attiva.", off: "L’estensione è disattivata. Attivala in Impostazioni di Safari → Estensioni.",
        unknown: "Attiva Float in Impostazioni di Safari → Estensioni.",
        ios: "Attiva Float in Impostazioni → App → Safari → Estensioni e consentila su tutti i siti.",
        step1: "Apri un video in Safari.", step2: "Tocca l’icona di Float nella barra (o nel menu Estensioni).",
        step3: "Oppure premi ⌥⇧P (Opzione-Maiusc-P). Premi di nuovo per uscire.",
        openSettings: "Esci e apri Impostazioni di Safari…",
        privacy: "Nessun dato viene raccolto, salvato o inviato.",
    },
    pt: {
        on: "A extensão está ativada.", off: "A extensão está desativada. Ative-a em Ajustes do Safari → Extensões.",
        unknown: "Ative o Float em Ajustes do Safari → Extensões.",
        ios: "Ative o Float em Ajustes → Apps → Safari → Extensões e permita-o em todos os sites.",
        step1: "Abra qualquer vídeo no Safari.", step2: "Toque no ícone do Float na barra (ou no menu Extensões).",
        step3: "Ou pressione ⌥⇧P (Option-Shift-P). Pressione de novo para sair.",
        openSettings: "Encerrar e abrir Ajustes do Safari…",
        privacy: "Nenhum dado é coletado, armazenado ou enviado.",
    },
    ja: {
        on: "拡張機能はオンです。", off: "拡張機能はオフです。Safari の設定 → 拡張機能 でオンにしてください。",
        unknown: "Safari の設定 → 拡張機能 で Float をオンにしてください。",
        ios: "設定 → アプリ → Safari → 機能拡張 で Float をオンにし、すべての Web サイトで許可してください。",
        step1: "Safari で動画を開きます。", step2: "ツールバー（または機能拡張メニュー）の Float アイコンをタップします。",
        step3: "または ⌥⇧P を押します。もう一度押すと終了します。",
        openSettings: "終了して Safari の設定を開く…",
        privacy: "データの収集・保存・送信は一切行いません。",
    },
    ko: {
        on: "확장 프로그램이 켜져 있습니다.", off: "확장 프로그램이 꺼져 있습니다. Safari 설정 → 확장 프로그램에서 켜세요.",
        unknown: "Safari 설정 → 확장 프로그램에서 Float를 켜세요.",
        ios: "설정 → 앱 → Safari → 확장 프로그램에서 Float를 켜고 모든 웹 사이트에서 허용하세요.",
        step1: "Safari에서 동영상을 엽니다.", step2: "도구 막대(또는 확장 프로그램 메뉴)의 Float 아이콘을 탭합니다.",
        step3: "또는 ⌥⇧P를 누르세요. 다시 누르면 종료됩니다.",
        openSettings: "종료하고 Safari 설정 열기…",
        privacy: "어떤 데이터도 수집, 저장 또는 전송하지 않습니다.",
    },
    zh: {
        on: "扩展已开启。", off: "扩展已关闭。请在 Safari 设置 → 扩展 中开启。",
        unknown: "请在 Safari 设置 → 扩展 中开启 Float。",
        ios: "请前往 设置 → App → Safari → 扩展 开启 Float，并允许其在所有网站上运行。",
        step1: "在 Safari 中打开任意视频。", step2: "轻点工具栏（或扩展菜单）中的 Float 图标。",
        step3: "或按 ⌥⇧P。再按一次即可退出。",
        openSettings: "退出并打开 Safari 设置…",
        privacy: "不收集、存储或发送任何数据。",
    },
    hi: {
        on: "एक्सटेंशन चालू है।", off: "एक्सटेंशन बंद है। इसे Safari सेटिंग्स → एक्सटेंशन में चालू करें।",
        unknown: "Safari सेटिंग्स → एक्सटेंशन में Float चालू करें।",
        ios: "सेटिंग्स → ऐप्स → Safari → एक्सटेंशन में Float चालू करें और सभी वेबसाइटों पर अनुमति दें।",
        step1: "Safari में कोई भी वीडियो खोलें।", step2: "टूलबार (या एक्सटेंशन मेनू) में Float आइकन पर टैप करें।",
        step3: "या ⌥⇧P दबाएँ। बाहर निकलने के लिए फिर से दबाएँ।",
        openSettings: "बंद करें और Safari सेटिंग्स खोलें…",
        privacy: "कोई डेटा एकत्र, संग्रहीत या भेजा नहीं जाता।",
    },
};

const lang = (navigator.language || "en").slice(0, 2).toLowerCase();
const t = STRINGS[lang] || STRINGS.en;

document.documentElement.lang = lang;
for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.dataset.i18n;
    if (key) el.textContent = t[key];
}

// Called from ViewController.swift.
function show(platform, enabled) {
    document.body.classList.add(`platform-${platform}`);
    const status = document.querySelector(".status");
    if (platform === "ios") status.textContent = t.ios;
    else if (enabled === true) status.textContent = t.on;
    else if (enabled === false) status.textContent = t.off;
    else status.textContent = t.unknown;
    status.classList.toggle("on", enabled === true);
}

document.querySelector("button.open-preferences").addEventListener("click", () => {
    webkit.messageHandlers.controller.postMessage("open-preferences");
});
