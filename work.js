(function () {
  "use strict";

  const root = document.getElementById("workDetail");
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const works = Array.isArray(window.WORKS) ? window.WORKS : [];
  const work = works.find((w) => w.id === id);

  /* ---------- 找不到作品 ---------- */
  if (!work) {
    root.innerHTML =
      '<div class="empty">' +
        "<h1>没找到这个作品</h1>" +
        "<p>链接可能失效了，或者这个作品还没发布。</p>" +
        '<a class="btn btn--solid" href="index.html#works">返回作品列表</a>' +
      "</div>";
    return;
  }

  document.title = work.title + " · 张三";

  /* ---------- 渲染各类内容块 ---------- */
  function renderBlock(b) {
    if (!b) return "";

    switch (b.type) {
      case "text":
        return '<p class="prose">' + b.content + "</p>";

      case "image":
        return (
          '<figure class="media">' +
            '<img src="' + b.src + '" alt="' + (b.caption || "") + '" loading="lazy">' +
            (b.caption ? "<figcaption>" + b.caption + "</figcaption>" : "") +
          "</figure>"
        );

      case "gallery":
        return (
          '<div class="gallery">' +
            (b.items || []).map(function (it) {
              return (
                '<figure class="media">' +
                  '<img src="' + it.src + '" alt="' + (it.caption || "") + '" loading="lazy">' +
                  (it.caption ? "<figcaption>" + it.caption + "</figcaption>" : "") +
                "</figure>"
              );
            }).join("") +
          "</div>"
        );

      case "video":
        return (
          '<figure class="media">' +
            '<video controls playsinline preload="metadata"' +
              (b.poster ? ' poster="' + b.poster + '"' : "") + ">" +
              '<source src="' + b.src + '">' +
              "你的浏览器不支持视频播放。" +
            "</video>" +
            (b.caption ? "<figcaption>" + b.caption + "</figcaption>" : "") +
          "</figure>"
        );

      case "embed":
        return (
          '<div class="embed">' +
            '<iframe src="' + b.src + '" allowfullscreen loading="lazy" ' +
              'allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"></iframe>' +
          "</div>" +
          (b.caption ? '<p class="prose" style="text-align:center;font-size:13px;color:#8A857E">' + b.caption + "</p>" : "")
        );

      case "files":
        return (
          '<div class="files">' +
            "<h3>" + (b.title || "相关文件") + "</h3>" +
            (b.items || []).map(function (f) {
              return (
                '<a class="file" href="' + f.url + '" target="_blank" rel="noopener">' +
                  '<span class="file-name">' + f.name + "</span>" +
                  '<span class="file-meta">' + (f.meta || "") + "</span>" +
                "</a>"
              );
            }).join("") +
          "</div>"
        );

      default:
        return "";
    }
  }

  /* ---------- 拼装页面 ---------- */
  const tagsHtml =
    work.tags && work.tags.length
      ? '<div class="work-tags">' +
          work.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") +
        "</div>"
      : "";

  const coverHtml = work.cover
    ? '<figure class="work-cover-lg"><img src="' + work.cover + '" alt="' + work.title + '"></figure>'
    : "";

  const blocksHtml = (work.blocks || []).map(renderBlock).join("");

  root.innerHTML =
    '<a class="back" href="index.html#works">← 返回作品列表</a>' +
    '<h1 class="work-title">' + work.title + "</h1>" +
    '<p class="work-summary">' + (work.summary || "") + "</p>" +
    tagsHtml +
    coverHtml +
    '<div class="work-content">' + blocksHtml + "</div>" +
    '<a class="back" href="index.html#works" style="margin-top:56px">← 返回作品列表</a>';

  /* 详情页内容也做一次淡入 */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    Array.prototype.forEach.call(
      root.querySelectorAll(".media, .gallery, .files, .prose"),
      function (el, i) {
        el.style.opacity = "0";
        el.style.transform = "translateY(16px)";
        el.style.transition = "opacity .7s cubic-bezier(.2,.7,.3,1), transform .7s cubic-bezier(.2,.7,.3,1)";
        el.style.transitionDelay = Math.min(i * 60, 400) + "ms";
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            el.style.opacity = "1";
            el.style.transform = "none";
          });
        });
      }
    );
  }
})();