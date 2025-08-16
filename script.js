let count = 0;

function increaseCounter() {
  count++;
  const counterEl = document.getElementById("counter");
  counterEl.innerText = "คุณกดไปแล้ว " + count + " ครั้ง";

  // ใส่ class bump
  counterEl.classList.add("bump");

  // ลบ class bump หลัง 200ms (เพื่อให้พร้อมเด้งรอบต่อไป)
  setTimeout(() => counterEl.classList.remove("bump"), 200);
}

function resetCounter() {
  count = 0;
  const counterEl = document.getElementById("counter");
  counterEl.innerText = "คุณยังไม่กดปุ่มเลย";
}
