let btn = document.querySelector(".btn");
let p = document.querySelector(".para");
btn.addEventListener("click", () => {
  let speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  let result = new speech();
  console.log(result);
  result.onresult = (e) => {
    console.log(e);
    let t = e.results[0][0].transcript;
    p.innerHTML = t;
  };
  result.start();
});