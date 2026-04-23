const mixBtn = document.getElementById("mix-btn");
const resultText = document.getElementById("result-text");
const smokeSlider = document.getElementById("smoke-slider");
const smokeOverlay = document.getElementById("smoke-overlay");
const ingredientButtons = document.querySelectorAll(".ingredient-btn:not(.final-btn)");
const greetingVideo = document.getElementById("greeting-video");
const greetingPlayBtn = document.getElementById("greeting-play-btn");
const greetingWrap = document.querySelector(".greeting-video-wrap");

const selection = {
  spirit: null,
  citrus: false,
  stabilizer: false
};

if (greetingVideo && greetingPlayBtn) {
  const playGreetingVideo = async () => {
    try {
      await greetingVideo.play();
    } catch (err) {
      console.log("Nepavyko paleisti sveikinimo video.", err);
    }
  };

  greetingPlayBtn.addEventListener("click", async () => {
    await playGreetingVideo();
  });

  greetingVideo.addEventListener("click", async () => {
    if (greetingVideo.paused) {
      await playGreetingVideo();
    }
  });

  greetingVideo.addEventListener("play", () => {
    if (greetingWrap) greetingWrap.classList.add("playing");
  });

  greetingVideo.addEventListener("pause", () => {
    if (greetingWrap) greetingWrap.classList.remove("playing");
  });

  greetingVideo.addEventListener("ended", () => {
    if (greetingWrap) greetingWrap.classList.remove("playing");
  });
}

ingredientButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;

    if (type === "spirit") {
      ingredientButtons.forEach((item) => {
        if (item.dataset.type === "spirit") {
          item.classList.remove("active");
        }
      });
      btn.classList.add("active");
      selection.spirit = btn.id;
    } else {
      btn.classList.toggle("active");
      selection[type] = btn.classList.contains("active");
    }

    mixBtn.disabled = !selection.spirit;
    resultText.innerHTML = "";
    resultText.style.backgroundColor = "transparent";
  });
});

mixBtn.addEventListener("click", () => {
  mixBtn.textContent = "Maišoma... ⏳";
  mixBtn.disabled = true;
  resultText.innerHTML = "";
  resultText.style.backgroundColor = "rgba(0,0,0,0.5)";

  setTimeout(() => {
    let resultHTML = "";

    if (selection.spirit === "whiskey-btn" && selection.stabilizer && selection.citrus) {
      resultText.style.color = "#d4af37";
      resultHTML =
        "🏆 <strong>LEGENDA!</strong> Ne chujeviausia Fonkačita per 9 metus. Su gimtadieniu!<br>" +
        "<img src='https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=200&q=80' " +
        "style='width:180px;height:180px;object-fit:cover;border-radius:15px;margin-top:20px;border:2px solid var(--gold);box-shadow:0 0 20px rgba(212,175,55,0.4);'><br>" +
        "<span style='font-size:2rem;display:block;margin-top:10px;'>💥🥃🍋💥</span>";
    } else if (selection.spirit === "whiskey-btn" && selection.stabilizer && !selection.citrus) {
      resultText.style.color = "#fff";
      resultHTML =
        "✅ <strong>Saugu.</strong> Fonkačita be laimo, bet svarbiausia - su apsauga.<br>" +
        "<img src='https://t4.ftcdn.net/jpg/02/67/49/29/240_F_267492992_90kOn71Ne6ZqJyxRTRJomiaBv8wwhiih.jpg' " +
        "style='width:180px;height:180px;object-fit:cover;border-radius:15px;margin-top:20px;border:2px solid #fff;'><br>" +
        "<span style='font-size:2rem;display:block;margin-top:10px;'>🥃🛡️</span>";
    } else if (!selection.stabilizer) {
      resultText.style.color = "#ff4c4c";
      resultHTML =
        "⚠️ <strong>KLAIDA!</strong> Pajutome vidurių atpalaidavimą... Rudu-mudu-tridu-da alert! Tuoj pat junk stabilizatorių!<br>" +
        "<span style='font-size:3rem;display:block;margin-top:10px;'>🚽💩🚑</span>";
    } else if (selection.spirit === "tequila-btn") {
      resultText.style.color = "#aaa";
      resultHTML =
        "🤔 <strong>Liaudies tekila?</strong> Tikrai? Per tavo gimtadienį? Nu jo... čia tikrai chujeviausia iš chujeviausio, ką galėjai pasirinkti.<br>" +
        "<span style='font-size:3rem;display:block;margin-top:10px;'>📉🤦‍♂️</span>";
    } else {
      resultText.style.color = "#666";
      resultHTML = "Umm... kas čia gavosi? Atrodo chujeviau nei chujeviausia. Ta prasme, geriau.";
    }

    resultText.innerHTML = resultHTML;
    mixBtn.textContent = "Maišyti iš naujo! →";
    mixBtn.disabled = false;
  }, 1500);
});

smokeSlider.addEventListener("input", () => {
  const opacity = Number(smokeSlider.value) / 100;
  smokeOverlay.style.opacity = String(opacity * 0.9);
});
