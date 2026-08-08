const nicknameForm = document.querySelector("#nickname-form");
const nicknameOutput = document.querySelector("#nickname-output");
const timeOutput = document.querySelector("#time");
const resultDialog = document.querySelector("#dialog-10");
const resultMessage = document.querySelector("#result-message");
const shareOnX = document.querySelector("#share-on-x");

let timer;
let timerStartedAt;
let resultPrepared = false;

nicknameForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(nicknameForm);
  const nickname = String(formData.get("nickname") || "").trim();

  nicknameOutput.textContent = nickname;

  clearInterval(timer);
  resultPrepared = false;
  resultMessage.textContent = "";
  shareOnX.hidden = true;
  delete shareOnX.dataset.shareUrl;
  timerStartedAt = Date.now();
  timeOutput.textContent = "0.0";

  timer = setInterval(() => {
    timeOutput.textContent = ((Date.now() - timerStartedAt) / 1000).toFixed(1);
  }, 100);
});

const prepareResult = () => {
  if (resultPrepared || !timerStartedAt) return;

  resultPrepared = true;
  clearInterval(timer);

  const elapsedSeconds = ((Date.now() - timerStartedAt) / 1000).toFixed(1);
  const nickname = nicknameOutput.textContent || "名無し";
  const siteUrl = window.location.href;
  const hashtags = "ダイアログオープナー";

  timeOutput.textContent = elapsedSeconds;
  resultMessage.textContent = `${nickname}さんの記録は${elapsedSeconds}秒です。`;

  const shareText = `${nickname}さんが全ダイアログを${elapsedSeconds}秒でオープンしました！`;
  const shareUrl = new URL("https://twitter.com/intent/tweet");
  shareUrl.searchParams.set("text", shareText);
  shareUrl.searchParams.set("url", siteUrl);
  shareUrl.searchParams.set("hashtags", hashtags);
  shareOnX.dataset.shareUrl = shareUrl.toString();
  shareOnX.hidden = false;
};

shareOnX.addEventListener("click", () => {
  window.open(shareOnX.dataset.shareUrl, "_blank", "noopener,noreferrer");
});

// command="show-modal" は dialog.open 属性を変更するため、開いた瞬間を監視する。
new MutationObserver(() => {
  if (resultDialog.open) prepareResult();
}).observe(resultDialog, { attributes: true, attributeFilter: ["open"] });
