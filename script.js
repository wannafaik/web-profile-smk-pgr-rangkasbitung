// JavaScript Interaktif untuk Website Profil Sekolah

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Navbar Height & Scroll Effect
  const navbar = document.getElementById("navbar");
  const updateNavbarHeight = () => {
    if (navbar) {
      const h = navbar.offsetHeight;
      document.documentElement.style.setProperty("--navbar-height", `${h}px`);
    }
  };
  updateNavbarHeight();
  window.addEventListener("resize", updateNavbarHeight);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    updateNavbarHeight();
  });

  // 2. Mobile Menu Toggle & Smooth Navigation
  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-list a, .dropdown-menu a");
  const dropdowns = document.querySelectorAll(".dropdown");

  // Create or get nav-overlay backdrop
  let navOverlay = document.querySelector(".nav-overlay");
  if (!navOverlay) {
    navOverlay = document.createElement("div");
    navOverlay.className = "nav-overlay";
    document.body.appendChild(navOverlay);
  }

  let savedScrollY = 0;
  let isNavDrawerOpen = false;

  const lockBodyScroll = () => {
    if (isNavDrawerOpen) return;
    isNavDrawerOpen = true;
    savedScrollY =
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    document.documentElement.classList.add("no-scroll");
    document.body.classList.add("no-scroll");
    document.body.style.top = `-${savedScrollY}px`;
  };

  const unlockBodyScroll = () => {
    if (!isNavDrawerOpen) return;
    isNavDrawerOpen = false;
    document.documentElement.classList.remove("no-scroll");
    document.body.classList.remove("no-scroll");
    const top = document.body.style.top;
    document.body.style.top = "";
    if (top) {
      const scrollPos = parseInt(top || "0", 10) * -1;
      window.scrollTo(0, scrollPos);
    }
  };

  const openNavDrawer = () => {
    if (navMenu) navMenu.classList.add("active");
    if (navOverlay) navOverlay.classList.add("active");
    lockBodyScroll();
    if (mobileToggle) {
      const icon = mobileToggle.querySelector("i");
      if (icon) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
      }
    }
  };

  const closeNavDrawer = () => {
    if (navMenu && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
      if (navOverlay) navOverlay.classList.remove("active");
      unlockBodyScroll();
      if (mobileToggle) {
        const icon = mobileToggle.querySelector("i");
        if (icon) {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
      }
    }
  };

  if (navOverlay) {
    navOverlay.addEventListener("click", closeNavDrawer);
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      if (navMenu.classList.contains("active")) {
        closeNavDrawer();
      } else {
        openNavDrawer();
      }
    });

    // Mobile dropdown accordion tap support (screen <= 992px)
    dropdowns.forEach((dropdown) => {
      const toggle = dropdown.querySelector(".dropdown-toggle");
      if (toggle) {
        toggle.addEventListener("click", (e) => {
          if (window.innerWidth <= 992) {
            e.preventDefault();
            e.stopPropagation();
            dropdowns.forEach((d) => {
              if (d !== dropdown) d.classList.remove("open");
            });
            dropdown.classList.toggle("open");
          }
        });
      }
    });

    // Close mobile menu on link click (kecuali klik dropdown toggle di mode mobile)
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (
          link.classList.contains("dropdown-toggle") &&
          window.innerWidth <= 992
        ) {
          return;
        }
        closeNavDrawer();
      });
    });

    // Close mobile menu jika klik di luar navMenu
    document.addEventListener("click", (e) => {
      if (
        navMenu.classList.contains("active") &&
        !navMenu.contains(e.target) &&
        !mobileToggle.contains(e.target)
      ) {
        closeNavDrawer();
      }
    });

    // Reset state jika window di-resize ke desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 992) {
        closeNavDrawer();
        dropdowns.forEach((d) => d.classList.remove("open"));
      }
    });
  }

  // 3. ANIMASI STATS / AKREDITASI & PRESTASI (BARU DITAMBAHKAN TANPA MERUSAK LAINNYA)
  const statsSection = document.getElementById("statsSection");
  if (statsSection) {
    function animateNumber(element, target, duration = 2000, suffix = "") {
      let startTime = null;
      let startValue = 1;

      function update(currentTime) {
        if (!startTime) startTime = currentTime;
        let progress = Math.min((currentTime - startTime) / duration, 1);
        let easeProgress = 1 - Math.pow(1 - progress, 3);
        let current = Math.floor(
          easeProgress * (target - startValue) + startValue,
        );

        element.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          element.textContent = target + suffix;
        }
      }
      requestAnimationFrame(update);
    }

    let hasAnimated = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            const statCards = statsSection.querySelectorAll(".stat-card");

            statCards.forEach((card, index) => {
              const numberEl = card.querySelector(".stat-number");
              if (!numberEl) return;

              if (index === 1) {
                animateNumber(numberEl, 100, 2000, "%");
              } else if (index === 2) {
                animateNumber(numberEl, 50, 2000, "+");
              } else if (index === 3) {
                animateNumber(numberEl, 85, 2000, "%");
              }
            });
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(statsSection);
  }

  // Fungsi animasi angka berurutan dari 1 sampai nilai akhir (digunakan di banner prestasi)
  function animateRandomNumbers(
    element,
    finalValue,
    duration = 2200,
    suffix = "",
  ) {
    let startTime = null;
    const startValue = 1;

    function update(currentTime) {
      if (!startTime) startTime = currentTime;
      let progress = Math.min((currentTime - startTime) / duration, 1);
      let easeProgress = 1 - Math.pow(1 - progress, 3);
      let current = Math.floor(
        easeProgress * (finalValue - startValue) + startValue,
      );

      element.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = finalValue + suffix;
      }
    }
    requestAnimationFrame(update);
  }

  // 3.1 ANIMASI STATS BANNER PRESTASI (UNTUK PRESTASI.HTML)
  const prestasiStatsBanner = document.querySelector(".prestasi-stats-banner");
  if (prestasiStatsBanner) {
    let hasAnimatedPrestasi = false;

    const triggerPrestasiAnimation = () => {
      if (hasAnimatedPrestasi) return;
      hasAnimatedPrestasi = true;
      const statItems = prestasiStatsBanner.querySelectorAll(
        ".prestasi-stat-item",
      );

      statItems.forEach((item, index) => {
        const numEl = item.querySelector(".prestasi-stat-num");
        if (!numEl) return;

        if (index === 0) {
          animateRandomNumbers(numEl, 50, 2200, "+"); // Target 50+
        } else if (index === 1) {
          animateRandomNumbers(numEl, 12, 2000, ""); // Target 12
        } else if (index === 2) {
          animateRandomNumbers(numEl, 25, 2200, "+"); // Target 25+
        } else if (index === 3) {
          animateRandomNumbers(numEl, 100, 2000, "%"); // Target 100%
        }
      });
    };

    // Cek langsung saat load/refresh jika posisinya langsung terlihat
    const rectPrestasi = prestasiStatsBanner.getBoundingClientRect();
    if (rectPrestasi.top < window.innerHeight && rectPrestasi.bottom >= 0) {
      triggerPrestasiAnimation();
    }

    const prestasiObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerPrestasiAnimation();
          }
        });
      },
      { threshold: 0.2 },
    );

    prestasiObserver.observe(prestasiStatsBanner);
  }
  //   CLOSE ANIMASI STATS / AKREDITASI & PRESTASI

  // 4. Smooth Scroll Indicator Trigger
  const scrollTrigger = document.getElementById("scrollTrigger");
  const targetSection =
    document.getElementById("statsSection") ||
    document.getElementById("profile");

  if (scrollTrigger && targetSection) {
    scrollTrigger.addEventListener("click", () => {
      targetSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // 5. Video Player Modal & YouTube Embed Handler
  const videoCard = document.getElementById("videoCard");
  const playBtn = document.getElementById("playBtn");
  const videoModal = document.getElementById("videoModal");
  const closeVideoModal = document.getElementById("closeVideoModal");
  const videoIframe = document.getElementById("videoIframe");

  // Helper untuk mengubah link YouTube (watch/youtu.be) menjadi embed link agar bisa diputar di iframe
  function formatYouTubeEmbedUrl(url) {
    if (!url) return "";
    if (url.includes("/embed/")) {
      return url.includes("autoplay=1")
        ? url
        : url + (url.includes("?") ? "&autoplay=1" : "?autoplay=1");
    }
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2] && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}?autoplay=1&rel=0`;
    }
    return url;
  }

  const defaultProfileVideoUrl = "https://www.youtube.com/watch?v=pJr1MqxACHE";

  const openVideoModal = () => {
    const rawUrl =
      (videoCard && videoCard.dataset.videoUrl) || defaultProfileVideoUrl;
    videoIframe.src = formatYouTubeEmbedUrl(rawUrl);
    videoModal.classList.add("active");
  };

  const closeVideo = () => {
    videoModal.classList.remove("active");
    videoIframe.src = ""; // Menghentikan pemutaran video
  };

  if (videoModal && closeVideoModal && videoIframe) {
    if (videoCard) {
      videoCard.addEventListener("click", openVideoModal);
    }

    if (playBtn) {
      playBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openVideoModal();
      });
    }

    closeVideoModal.addEventListener("click", closeVideo);

    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) {
        closeVideo();
      }
    });

    // Tutup modal jika tombol ESC ditekan
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && videoModal.classList.contains("active")) {
        closeVideo();
      }
    });
  }

  // 6. Contact Modal ("Hubungi Kami")
  const hubungiButtons = document.querySelectorAll(
    ".btn-hubungi, .btn-menu-hubungi, #btnHubungi",
  );
  const contactModal = document.getElementById("contactModal");
  const closeContactModal = document.getElementById("closeContactModal");

  if (contactModal && closeContactModal) {
    hubungiButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        closeNavDrawer(); // Tutup drawer navigasi jika sedang terbuka di mobile
        contactModal.classList.add("active");
      });
    });

    closeContactModal.addEventListener("click", () => {
      contactModal.classList.remove("active");
    });

    contactModal.addEventListener("click", (e) => {
      if (e.target === contactModal) {
        contactModal.classList.remove("active");
      }
    });

    // Tutup modal contact jika tombol ESC ditekan
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && contactModal.classList.contains("active")) {
        contactModal.classList.remove("active");
      }
    });
  }

  // =========================================================
  // 8. RENDER, FILTER & PENCARIAN GURU DAN TENAGA KEPENDIDIKAN (GTK)
  // =========================================================
  const gtkTableBody = document.getElementById("gtkTableBody");
  const gtkSearchInput = document.getElementById("gtkSearchInput");
  const gtkSubjectFilter = document.getElementById("gtkSubjectFilter");
  const gtkCount = document.getElementById("gtkCount");
  const gtkTotal = document.getElementById("gtkTotal");
  const gtkEmptyState = document.getElementById("gtkEmptyState");

  if (gtkTableBody && gtkSearchInput && gtkSubjectFilter) {
    const dataGuru = Array.isArray(window.gtkData) ? window.gtkData : [];

    // Render baris tabel secara otomatis dari guru-data.js
    if (dataGuru.length > 0) {
      const fragment = document.createDocumentFragment();
      dataGuru.forEach((guru, index) => {
        const tr = document.createElement("tr");

        const tdNo = document.createElement("td");
        tdNo.className = "col-no";
        tdNo.textContent = index + 1;

        const tdNama = document.createElement("td");
        tdNama.className = "col-nama";
        tdNama.textContent = guru.nama;

        const tdDiklat = document.createElement("td");
        tdDiklat.className = "col-diklat";
        guru.diklat.forEach((mapel) => {
          const span = document.createElement("span");
          span.className = "diklat-badge";
          span.textContent = mapel;
          tdDiklat.appendChild(span);
        });

        tr.appendChild(tdNo);
        tr.appendChild(tdNama);
        tr.appendChild(tdDiklat);
        fragment.appendChild(tr);
      });
      gtkTableBody.innerHTML = "";
      gtkTableBody.appendChild(fragment);
    }

    const gtkRows = Array.from(gtkTableBody.querySelectorAll("tr"));
    if (gtkCount) gtkCount.textContent = gtkRows.length;
    if (gtkTotal) gtkTotal.textContent = gtkRows.length;

    const uniqueSubjects = new Set();

    gtkRows.forEach((row) => {
      row.querySelectorAll(".diklat-badge").forEach((badge) => {
        uniqueSubjects.add(badge.textContent.trim());
      });
    });

    Array.from(uniqueSubjects)
      .sort((a, b) => a.localeCompare(b, "id"))
      .forEach((subject) => {
        const option = document.createElement("option");
        option.value = subject;
        option.textContent = subject;
        gtkSubjectFilter.appendChild(option);
      });

    const filterGtkRows = () => {
      const query = gtkSearchInput.value.trim().toLowerCase();
      const selectedSubject = gtkSubjectFilter.value;
      let visibleCount = 0;

      gtkRows.forEach((row) => {
        const nama = row.querySelector(".col-nama").textContent.toLowerCase();
        const badges = Array.from(row.querySelectorAll(".diklat-badge")).map((b) =>
          b.textContent.trim()
        );
        const diklatText = badges.join(" ").toLowerCase();

        const matchesQuery =
          !query || nama.includes(query) || diklatText.includes(query);
        const matchesSubject =
          selectedSubject === "all" || badges.includes(selectedSubject);

        if (matchesQuery && matchesSubject) {
          row.style.display = "";
          visibleCount++;
        } else {
          row.style.display = "none";
        }
      });

      if (gtkCount) {
        gtkCount.textContent = visibleCount;
      }
      if (gtkEmptyState) {
        gtkEmptyState.style.display = visibleCount === 0 ? "block" : "none";
      }
    };

    gtkSearchInput.addEventListener("input", filterGtkRows);
    gtkSubjectFilter.addEventListener("change", filterGtkRows);
  }
});
