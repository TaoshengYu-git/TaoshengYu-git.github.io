/* =============================================================
   MyWeb · 公共脚本
   1. 移动端菜单   2. 当前页高亮   3. 滚动入场
   4. 相册灯箱     5. 留言表单校验  6. 交互示例
   7. 相册视图切换  8. 年份
   全部原生 JS，不依赖任何框架
   ============================================================= */
(function () {
  "use strict";

  /* ---------- 1. 移动端菜单 ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // 点导航里的链接后自动收起
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 2. 当前页高亮 ---------- */
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function (a) {
    var target = a.getAttribute("href").split("/").pop();
    if (target === here) {
      a.classList.add("is-active");
      a.setAttribute("aria-current", "page");
    }
  });

  /* ---------- 3. 滚动入场 ---------- */
  var items = document.querySelectorAll(".reveal");
  if (items.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add("is-in"); });
    }
  }

  /* ---------- 4. 相册灯箱 ---------- */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector("img");
    var lbCap = lightbox.querySelector("figcaption");
    var lbClose = lightbox.querySelector(".lightbox__close");
    var lastFocused = null;

    function openBox(btn) {
      var img = btn.querySelector("img");
      if (!img) return;
      lastFocused = btn;
      lbImg.src = img.getAttribute("src");
      lbImg.alt = img.getAttribute("alt") || "";
      lbCap.textContent = img.getAttribute("alt") || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lbClose.focus();
    }

    function closeBox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused) lastFocused.focus();
    }

    document.querySelectorAll(".shot").forEach(function (btn) {
      btn.addEventListener("click", function () { openBox(btn); });
    });

    lbClose.addEventListener("click", closeBox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeBox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeBox();
    });
  }

  /* ---------- 5. 留言表单校验 ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    var success = document.getElementById("formSuccess");

    function fieldOf(el) { return el.closest(".field"); }

    function setInvalid(el, on) {
      var f = fieldOf(el);
      if (f) f.classList.toggle("is-invalid", on);
      el.setAttribute("aria-invalid", on ? "true" : "false");
    }

    function validate(el) {
      var value = (el.value || "").trim();
      var ok = value.length > 0;

      if (el.type === "email" && ok) {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      }
      if (el.id === "message" && ok) {
        ok = value.length >= 10;
      }
      setInvalid(el, !ok);
      return ok;
    }

    var fields = form.querySelectorAll("input[required], textarea[required]");

    fields.forEach(function (el) {
      el.addEventListener("blur", function () { validate(el); });
      el.addEventListener("input", function () {
        if (fieldOf(el).classList.contains("is-invalid")) validate(el);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault(); // 没有后端，先拦下默认提交
      var allOk = true;
      fields.forEach(function (el) {
        if (!validate(el)) allOk = false;
      });

      if (!allOk) {
        var first = form.querySelector(".field.is-invalid input, .field.is-invalid textarea");
        if (first) first.focus();
        return;
      }

      // 演示用：不真的发送，只给出反馈
      success.classList.add("is-visible");
      success.textContent = "谢谢你的留言！这是一个课程作业演示页面，内容不会真正发送。";
      form.reset();
      fields.forEach(function (el) { setInvalid(el, false); });
    });
  }

  /* ---------- 6. 交互示例：点击放出自我介绍 ---------- */
  var helloBtn = document.getElementById("hello");
  var messageEl = document.getElementById("message");
  var INTRO = "大家好，我是来自华中科技大学计算机2608班的余焘晟，" +
    "我来自湖北武汉，个人爱好是篮球羽毛球，请多多指教。";

  if (helloBtn && messageEl) {
    helloBtn.addEventListener("click", function () {
      var open = messageEl.classList.toggle("highlight");
      messageEl.textContent = open ? INTRO : "等待点击";
      messageEl.setAttribute("title", open ? "已更新" : "未点击");
      helloBtn.textContent = open ? "收起" : "打个招呼";
    });
  }

  /* ---------- 7. 相册视图切换 ---------- */
  var viewToggle = document.getElementById("viewToggle");
  if (viewToggle) {
    var gallery = document.querySelector(".gallery");
    var viewStatus = document.getElementById("viewStatus");

    viewToggle.addEventListener("click", function () {
      var compact = gallery.classList.toggle("is-compact");
      viewToggle.setAttribute("aria-pressed", compact ? "true" : "false");
      viewToggle.textContent = compact ? "切换为三列" : "切换为四列";
      viewStatus.textContent = compact ? "当前：四列" : "当前：三列";
    });
  }

  /* ---------- 8. 页脚年份 ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
