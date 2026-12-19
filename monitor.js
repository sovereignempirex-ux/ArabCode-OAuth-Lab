(() => {
  const key = "arabcode.oauthLab.v1";
  const start = location.hash === "#oauth-lab" && /^\/(ar|en)\/login\/?$/.test(location.pathname);
  const saved = sessionStorage.getItem(key);
  if (!start && !saved) return;
  sessionStorage.removeItem(key);
  let attempt;
  try { attempt = JSON.parse(saved) } catch { return }
  if (!start && (!["Google","GitHub"].includes(attempt?.provider) || !Number.isFinite(attempt.time))) return;
  const panel = document.createElement("aside");
  const shadow = panel.attachShadow({mode:"closed"});
  shadow.innerHTML = `<style>:host{position:fixed;bottom:15px;left:15px;z-index:2147483647;max-width:min(350px,90vw);direction:rtl}section{background:#101828;color:#eee;border:1px solid #40516a;padding:16px;border-radius:14px;font:14px/1.7 Tahoma;box-shadow:0 6px 25px #0004}b,a{color:#66ead0}button{float:left;background:none;color:white;border:0;cursor:pointer;font-size:19px}p{margin:6px 0}</style><section><button aria-label="إغلاق">×</button><b>Arab Code · OAuth</b><p role="status"></p></section>`;
  const status = shadow.querySelector("p");
  const stop = new AbortController();
  shadow.querySelector("button").onclick = () => {
    stop.abort();
    sessionStorage.removeItem(key);
    panel.remove();
  };
  if (start) {
    status.textContent = "المتابعة شغالة. اختار Google أو GitHub من أزرار الموقع.";
    document.addEventListener("click", event => {
      if (!event.isTrusted) return;
      const button = event.target.closest?.("button");
      if (!button || button.disabled) return;
      const provider = ["Google","GitHub"].find(name => button.textContent.includes(name));
      if (!provider) {
        if (button.type === "submit") sessionStorage.removeItem(key);
        return;
      }
      sessionStorage.setItem(key, JSON.stringify({provider,time:Date.now()}));
      status.textContent = "اخترت " + provider + ". لو الصفحة ما اتغيّرتش، راجع رسالة الموقع.";
    }, {capture:true,signal:stop.signal});
  } else {
    const elapsed = Date.now() - attempt.time;
    const result = classify(location.pathname, new URLSearchParams(location.search).get("error"), elapsed);
    const messages = {
      home:"وصلت للصفحة الرئيسية. افتح حسابك للتأكد من الجلسة ومزوّد الدخول.",
      error:"الموقع رجّع خطأ OAuth. ممكن الطلب اتلغى أو التحقق فشل.",
      appeal:"الموقع حوّلك لصفحة التظلمات. راجع حالة الحساب.",
      expired:"انتهى وقت المتابعة. ابدأ تجربة جديدة.",
      unknown:"وجهة الرجوع غير متوقعة. مقدرتش أتأكد من النتيجة."
    };
    status.textContent = attempt.provider + " · " + (elapsed/1000).toFixed(1) + " ثانية — " + messages[result];
    if (result === "home") {
      const link = document.createElement("a");
      link.href = "/" + location.pathname.split("/")[1] + "/account";
      link.textContent = "فتح حسابي";
      status.after(link);
    }
  }
  document.addEventListener("DOMContentLoaded", () => document.body.append(panel), {once:true});
})();
