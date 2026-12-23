const [b, s, o] = ["b", "s", "o"].map(i => document.getElementById(i));
b.onclick = async () => {
  const w = new URLSearchParams(location.search).get("w");
  if (!w || !w.startsWith("https://api.telebotcreator.com/")) {
    s.textContent = "Use the bot button";
    return;
  }
  const id = localStorage.getItem("did") || Date.now() + "-" + Math.random();
  localStorage.setItem("did", id);
  b.hidden = true;
  s.textContent = "Loading...";
  await fetch(w, {method: "POST", mode: "no-cors", body: id});
  setTimeout(() => { s.textContent = "Done!"; o.hidden = false; }, 3000);
};
o.onclick = () => {
  Telegram.WebApp.openTelegramLink("https://t.me/SM_RealPaymentBot?start=verified");
  Telegram.WebApp.close();
};
