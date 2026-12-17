let i=0, imgArr=new Array();  //宣告使用變數 i 及 陣列 imgArr
imgArr[0] = "https://xyuu-1153845.github.io/xyuu116/p.jpg";
imgArr[1] = "https://xyuu-1153845.github.io/xyuu116/p2.jpg";
imgArr[2] = "https://xyuu-1153845.github.io/xyuu116/p4.jpg";
imgArr[3] = "https://xyuu-1153845.github.io/xyuu116/p3.jpg";

function showImg() {
  document.getElementById('ico').src = imgArr[i]; // 指定 img 的 src
  i = (i+1) % 4;  // 把 i加1 之後，除以4(因有四張圖輪播)，將餘數再放回變數 i 裡
}

function show() {
  setInterval(showImg, 2000);  //每隔2秒呼叫一次showImg函數
}