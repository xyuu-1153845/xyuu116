let i = 0, imgArr = new Array(); // 宣告使用變數 i 及 陣列 imgArr
imgArr[0] = "https://xyuu-1153845.github.io/xyuu116/p.jpg";
imgArr[1] = "https://xyuu-1153845.github.io/xyuu116/p2.jpg";
imgArr[2] = "https://xyuu-1153845.github.io/xyuu116/p4.jpg";
imgArr[3] = "https://xyuu-1153845.github.io/xyuu116/p3.jpg";

let timer = null;      // 用來儲存計時器
let isPlaying = true;  // 記錄目前是否正在輪播

function showImg() {
  document.getElementById('ico').src = imgArr[i]; // 指定 img 的 src
  i = (i + 1) % 4; // 把 i 加 1 之後除以 4，將餘數放回變數 i 裡
}

function show() {
  // 先清除舊的計時器，避免重複加速
  if (timer) clearInterval(timer);
  timer = setInterval(showImg, 2000); // 每隔 2 秒呼叫一次 showImg 函數
}

function togglePlay() {
  const btn = document.getElementById('pauseBtn');
  
  if (isPlaying) {
    clearInterval(timer);      // 暫停輪播
    isPlaying = false;
    btn.innerText = "繼續 ▶";
  } else {
    show();                    // 重新開始輪播
    isPlaying = true;
    btn.innerText = "暫停 ⏸";
  }
}