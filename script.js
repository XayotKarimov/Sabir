let count = 0;
let clickTimes = [];

document.getElementById("clickBtn").addEventListener("click", () => {
  const now = Date.now();
  clickTimes.push(now);

  // 10 soniyadan ortiq vaqtni kesib tashlaymiz
  clickTimes = clickTimes.filter(t => now - t < 10000);

  count++;
  document.getElementById("count").innerText = count;

  if (clickTimes.length > 20) {
    document.getElementById("status").innerText = "Juda tez bosding! O‘yin tugadi 😵";
    document.getElementById("clickBtn").disabled = true;
  } else if (count >= 50) {
    document.getElementById("status").innerText = "Tabriklaymiz! Sabr bilan yutding! 🏆";
    document.getElementById("clickBtn").disabled = true;
  }
});
