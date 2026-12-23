const [b, s, o] = ["b", "s", "o"].map(i => document.getElementById(i));
const n = new URLSearchParams(location.search).get("n");
let id = localStorage.getItem("dev") ||
  Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
localStorage.setItem("dev", id);
b.onclick = () => {
  b.hidden = true;
  s.textContent = "Loading...";
  setTimeout(() => { s.textContent = "Tap Open Bot"; o.hidden = false; }, 2000);
};
o.onclick = () => {
  Telegram.WebApp.openTelegramLink(
    "https://t.me/SM_RealPaymentBot?start=d_" + n + "_" + id);
  Telegram.WebApp.close();
};
