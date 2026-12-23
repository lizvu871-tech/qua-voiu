window.addEventListener("DOMContentLoaded", () => {
  // 1. Xử lý form đăng nhập -> trangchu.html
  const loginForm = document.getElementById("loginForm");
  const snowLayer = document.getElementById("snowLayer");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const usernameEl = document.getElementById("username");
      const passwordEl = document.getElementById("password");
      const username = usernameEl ? usernameEl.value.trim() : "";
      const password = passwordEl ? passwordEl.value.trim() : "";

      if (!username || !password) {
        alert("Vui lòng nhập đầy đủ thông tin trước khi mở quà nhé!");
        return;
      }

      // Nếu muốn bắt buộc nhập đúng ngày sinh mới cho vào trang chủ, bật đoạn dưới:
      // const NGAY_SINH_EM = "2512";
      // if (password !== NGAY_SINH_EM) {
      //   alert("Sai Ngày Sinh Em rồi, thử lại nhé!");
      //   return;
      // }

      window.location.href = "trangchu.html";
    });
  }

  // 2. Hiệu ứng tuyết rơi
  function spawnSnow() {
    if (!snowLayer) return;
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.45 ? "❄" : "•";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = (Math.random() * 10 + 11) + "px";
    flake.style.opacity = (Math.random() * 0.5 + 0.45).toFixed(2);

    const duration = Math.random() * 4 + 5;
    flake.style.animationDuration = duration + "s";

    snowLayer.appendChild(flake);
    setTimeout(() => flake.remove(), duration * 1000);
  }
  setInterval(spawnSnow, 260);

  // 3. Intro trái tim hồng rớt & đếm % nhanh
  const overlay = document.getElementById("intro-overlay");
  const percentText = document.getElementById("intro-percent");
  const canvas = document.getElementById("heart-canvas");

  if (overlay && percentText && canvas) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const colors = ["#ff8fab", "#fb6f92", "#ff5d8f", "#ff758f", "#ffb3c6", "#f472b6"];
    const hearts = [];
    const minSide = Math.min(width, height);

    const bigCount = 14;
    const cols = 5;
    const rows = 3;
    const cellW = width / cols;
    const cellH = height / rows;
    const bigSizeBase = Math.max(200, minSide * 0.44);

    let idx = 0;
    for (let r = rows - 1; r >= 0 && idx < bigCount; r--) {
      for (let c = 0; c < cols && idx < bigCount; c++) {
        const size = bigSizeBase + (Math.random() * 50 - 20);
        const targetX = c * cellW + cellW * 0.5 + (Math.random() - 0.5) * 75;
        const targetY = r * cellH + cellH * 0.5 - size * 0.42 + (Math.random() - 0.5) * 50;

        hearts.push({
          x: Math.max(size * 0.25, Math.min(width - size * 0.25, targetX)),
          y: -size - idx * 95 - Math.random() * 60,
          targetY: targetY,
          size: size,
          speed: 13 + Math.random() * 5,
          color: colors[idx % colors.length],
          rotation: (Math.random() - 0.5) * 0.5,
          settled: false
        });
        idx++;
      }
    }

    for (let i = 0; i < 12; i++) {
      const size = Math.max(65, minSide * 0.14) + Math.random() * 55;
      hearts.push({
        x: Math.random() * width,
        y: -size - 120 - i * 80 - Math.random() * 100,
        targetY: height * 0.15 + Math.random() * (height * 0.7) - size * 0.4,
        size: size,
        speed: 10 + Math.random() * 6,
        color: colors[(i + 1) % colors.length],
        rotation: (Math.random() - 0.5) * 0.85,
        settled: false
      });
    }

    function drawHeart(x, y, size, color, rotation) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
      ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.3, 0, size);
      ctx.bezierCurveTo(0, (size + topCurveHeight) / 1.3, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
      ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    let animationId;

    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < hearts.length; i++) {
        const h = hearts[i];
        if (!h.settled) {
          h.y += h.speed;
          if (h.y >= h.targetY) {
            h.y = h.targetY;
            h.settled = true;
          }
        }
        drawHeart(h.x, h.y, h.size, h.color, h.rotation);
      }
      animationId = requestAnimationFrame(animate);
    }

    animate();

    let percent = 1;
    const counterInterval = setInterval(() => {
      percent++;
      percentText.textContent = percent + "%";

      if (percent >= 100) {
        clearInterval(counterInterval);
        setTimeout(() => {
          overlay.classList.add("hide");
          setTimeout(() => cancelAnimationFrame(animationId), 600);
        }, 350);
      }
    }, 14);
  }

  // 4. Nở to ô + nổi chữ + vệt sáng hồng chạy vòng quanh viền cho 2 ô nhập
  const inputs = [
    document.getElementById("username"),
    document.getElementById("password")
  ]
    .filter(Boolean)
    .slice(0, 2);

  const wraps = [];
  const syncFns = [];

  inputs.forEach((inp, i) => {
    const labelText = (
      inp.getAttribute("placeholder") || (i === 0 ? "Tên Của Vợ" : "Ngày Sinh Em")
    ).trim();
    inp.setAttribute("placeholder", "");

    const wrap = document.createElement("div");
    wrap.className = "lead-input-wrap";
    if (i === 1) wrap.style.animationDelay = "-0.8s";

    const floatingLabel = document.createElement("span");
    floatingLabel.className = "lead-floating-label";
    floatingLabel.textContent = labelText;

    inp.parentNode.insertBefore(wrap, inp);
    wrap.appendChild(inp);
    wrap.appendChild(floatingLabel);

    const refreshState = () => {
      const hasVal = inp.value && inp.value.trim().length > 0;
      const isFocused = document.activeElement === inp;
      wrap.classList.toggle("active", Boolean(hasVal || isFocused));
      syncFns.forEach((fn) => setTimeout(fn, 60));
      syncFns.forEach((fn) => setTimeout(fn, 260));
    };

    inp.addEventListener("focus", refreshState);
    inp.addEventListener("blur", refreshState);
    inp.addEventListener("input", refreshState);
    refreshState();

    wraps.push(wrap);
  });

  const svgNS = "http://www.w3.org/2000/svg";
  wraps.forEach((wrap, i) => {
    if (wrap.querySelector(".lead-perimeter-svg")) return;

    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "lead-perimeter-svg");
    svg.style.cssText =
      "position:absolute;inset:-1.5px;width:calc(100% + 3px);height:calc(100% + 3px);z-index:4;pointer-events:none;overflow:visible;";

    const gradId = `softLoopGrad_${i}`;
    const defs = document.createElementNS(svgNS, "defs");
    const grad = document.createElementNS(svgNS, "linearGradient");
    grad.setAttribute("id", gradId);
    grad.setAttribute("x1", "0%");
    grad.setAttribute("y1", "0%");
    grad.setAttribute("x2", "100%");
    grad.setAttribute("y2", "0%");

    [
      { offset: "0%", color: "#ff8fab", opacity: "0.1" },
      { offset: "65%", color: "#f472b6", opacity: "0.55" },
      { offset: "100%", color: "#ffe5ec", opacity: "0.95" }
    ].forEach((s) => {
      const stop = document.createElementNS(svgNS, "stop");
      stop.setAttribute("offset", s.offset);
      stop.setAttribute("stop-color", s.color);
      stop.setAttribute("stop-opacity", s.opacity);
      grad.appendChild(stop);
    });

    defs.appendChild(grad);
    svg.appendChild(defs);

    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", "1.5");
    rect.setAttribute("y", "1.5");
    rect.setAttribute("rx", "12");
    rect.setAttribute("ry", "12");
    rect.setAttribute("fill", "none");
    rect.setAttribute("stroke", `url(#${gradId})`);
    rect.setAttribute("stroke-width", "2.2");
    rect.setAttribute("stroke-linecap", "round");
    rect.style.opacity = "0.75";

    const animName = `softLoop_${i}`;
    const styleTag = document.createElement("style");
    document.head.appendChild(styleTag);

    const syncRect = () => {
      const w = Math.max(24, wrap.clientWidth);
      const h = Math.max(24, wrap.clientHeight);
      rect.setAttribute("width", Math.max(10, w - 3));
      rect.setAttribute("height", Math.max(10, h - 3));
      const perim = Math.round(2 * ((w - 3) + (h - 3)));
      const dashLen = Math.max(45, Math.round(perim * 0.22));
      rect.style.strokeDasharray = `${dashLen} ${perim}`;
      styleTag.textContent = `@keyframes ${animName}{from{stroke-dashoffset:0}to{stroke-dashoffset:-${perim}}}`;
      rect.style.animation = `${animName} 2.2s linear infinite`;
      rect.style.animationDelay = `${-(i * 0.75)}s`;
    };

    svg.appendChild(rect);
    wrap.appendChild(svg);
    syncFns.push(syncRect);
    window.addEventListener("resize", syncRect);
    setTimeout(syncRect, 50);
  });

  if (loginForm) {
    loginForm.addEventListener("submit", () => {
      wraps.forEach((w) => w.classList.add("fast"));
      setTimeout(() => wraps.forEach((w) => w.classList.remove("fast")), 1400);
    });
  }
});