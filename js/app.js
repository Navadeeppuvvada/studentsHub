(() => {
    const paths = {
        "index": "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
        "subjects": "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
        "assignments": "M9 5H5v16h14V5h-4M9 3h6v4H9zM9 14l2 2 4-5",
        "attendance": "M21 12a9 9 0 1 1-9-9q3 0 5 1M8 11l4 4 9-10",
        "timetable": "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 14h1m5 0h1m-7 3h1",
        "study-planner": "M5 4h11v16H5zM3 8h4m-4 4h4m-4 4h4m13-9v10l-1 2",
        "study-materials": "M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2zM2 10h20",
        "focus-room": "M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0M10 2h4m-2 0v4m6 2 2-2m-8 8 3-4",
        "career-arena": "M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
        "peer-learning": "M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M2 21q0-6 7-6t7 6m1-17q6 4 0 8m1 4q4 1 4 5",
        "announcements": "M3 9h6l11-5v16L9 15H3zM9 9v6m-4 0 2 6h4l-2-6",
        "events-clubs": "M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z",
        "lost-found": "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6",
        "placement": "M3 7h18v13H3zM8 7V4h8v3M3 12q9 5 18 0m-9 1v3",
        "community": "M3 4h18v14H9l-6 4zM8 9h8m-8 4h5",
        "notifications": "M4 18h16l-2-4V9a6 6 0 0 0-12 0v5zM10 21q2 2 4 0M12 2v1",
        "profile": "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21q0-6 8-6t8 6",
        "settings": "M3 6h4m4 0h10M3 18h10m4 0h4M7 4h4v4H7zm6 12h4v4h-4z",
        "about": "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v5m0-9v.5",
        "menu": "M3 5h18M3 12h18M3 19h18",
        "cap": "M1 9l11-5 11 5-11 5zM6 12v5q6 5 12 0v-5m4-2v7",
        "arrow": "M4 12h16m-6-6 6 6-6 6",
        "play": "M6 4l13 8-13 8Z"
    };
    const glyph = key => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;

    const nav = [
        {
            section: "OVERVIEW",
            items: [
                ["Dashboard", "index.html"]
            ]
        },
        {
            section: "ACADEMIC",
            items: [
                ["Subjects", "subjects.html"],
                ["Assignments", "assignments.html"],
                ["Attendance", "attendance.html"],
                ["Timetable", "timetable.html"],
                ["Study Planner", "study-planner.html"],
                ["Study Materials", "study-materials.html"],
                ["Focus Room", "focus-room.html"],
                ["Coding Arena", "career-arena.html"],
                ["Peer Connect", "peer-learning.html"]

            ]
        },
        {
            section: "CAMPUS",
            items: [
                ["Announcements", "announcements.html"],
                ["Events & Clubs", "events-clubs.html"],
                ["Lost & Found", "lost-found.html"],
                ["Placement", "placement.html"],
                ["Community", "community.html"]
            ]
        },
        {
            section: "PERSONAL",
            items: [
                ["Notifications", "notifications.html"],
                ["My Profile", "profile.html"],
                ["Settings", "settings.html"],
                ["About StudentHub", "about.html"]
            ]
        }
    ];

    function init() {
        const sidebar = document.querySelector("[data-sidebar]");
        const mobileSidebar = sidebar ||
            document.querySelector("[data-mobile-sidebar]");
        const current = location.pathname.split("/").pop() || "index.html";

        if (sidebar) {
            sidebar.innerHTML = `
                <div class="sidebar-brand">
                    <div class="brand-mark">${glyph("cap")}</div>
                    <div class="sidebar-brand-text">
                        <h2 class="brand-name">StudentHub</h2>
                        <p class="brand-tagline">YOUR ACADEMIC SPACE</p>
                    </div>
                </div>

                <nav>
                    ${nav.map(group => `
                        <div class="nav-group">
                            <p class="nav-label">${group.section}</p>
                            ${group.items.map(([label, href]) => `
                                <a
                                    class="nav-link ${current === href ? "active" : ""}"
                                    href="${href}"
                                    ${current === href ? 'aria-current="page"' : ""}
                                >
                                    <span class="nav-ico">${glyph(href.slice(0, -5))}</span>
                                    <span>${label}</span>
                                    ${current === href ? '<i class="nav-dot"></i>' : ""}
                                </a>
                            `).join("")}
                        </div>
                    `).join("")}
                </nav>

                <div class="sidebar-bottom">
                    <span class="user-avatar">N</span>
                    <span class="user-meta">
                        <strong data-user-name>Student account</strong>
                        <small data-user-email>Sign in to sync your account</small>
                    </span>
                    <a class="icon-button"
                       href="settings.html"
                       aria-label="Settings">${glyph("settings")}</a>
                </div>
            `;
        }

        document.querySelectorAll("[data-year]").forEach(el => {
            el.textContent = new Date().getFullYear();
        });

        document.querySelectorAll("[data-current-date]").forEach(el => {
            el.textContent = new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });
        });

        document.querySelectorAll("[data-glyph]").forEach(el => {
            el.innerHTML = glyph(el.dataset.glyph);
        });
        if (sidebar) {
            const title = document.querySelector(".topbar-title");
            if (title) title.textContent = sidebar.querySelector(".active")?.textContent.trim() || title.textContent;
            const bell = document.querySelector('.topbar-actions a[href="notifications.html"]');
            if (bell) {
                bell.className = "icon-button";
                bell.setAttribute("aria-label", "Notifications");
                bell.innerHTML = glyph("notifications");
            }
        }

        const menu = document.querySelector("[data-mobile-menu]");

        if (menu && mobileSidebar) {
            if (sidebar) menu.innerHTML = glyph("menu");
            document.addEventListener("keydown", event => {
                if (event.key === "Escape" && mobileSidebar.classList.contains("open")) {
                    mobileSidebar.classList.remove("open");
                    menu.setAttribute("aria-expanded", "false");
                    menu.focus();
                }
            });
            menu.addEventListener("click", () => {
                const isOpen = mobileSidebar.classList.toggle("open");
                menu.setAttribute("aria-expanded", String(isOpen));
            });
        }

        document.addEventListener("click", e => {
            if (
                mobileSidebar &&
                mobileSidebar.classList.contains("open") &&
                !mobileSidebar.contains(e.target) &&
                !menu?.contains(e.target)
            ) {
                mobileSidebar.classList.remove("open");
                menu?.setAttribute("aria-expanded", "false");
            }
        });

        function updateAccountUI(user = readSession()) {
            const name = user?.name || user?.displayName || "";
            const email = user?.email || "";
            const initial = (name || email || "S").trim().charAt(0).toUpperCase();

            document.querySelectorAll("[data-user-name]").forEach(el => {
                el.textContent = name || "Student account";
            });
            document.querySelectorAll("[data-user-email]").forEach(el => {
                el.textContent = email || (name ? "Student account" : "Sign in to sync your account");
            });
            document.querySelectorAll(".avatar, .user-avatar").forEach(el => {
                el.textContent = initial;
            });

            let authButton = document.querySelector("#auth-button, [data-auth-button]");
            if (!authButton) {
                const actions = document.querySelector(".topbar-actions");
                if (actions) {
                    authButton = document.createElement("button");
                    authButton.className = "btn btn-quiet auth-action";
                    authButton.type = "button";
                    authButton.dataset.authButton = "";
                    actions.prepend(authButton);
                }
            }

            if (authButton) {
                authButton.textContent = user ? "Sign out" : "Sign in";
                authButton.setAttribute("aria-label", user ? "Sign out" : "Sign in");
                if (!authButton.dataset.bound) {
                    authButton.dataset.bound = "true";
                    authButton.addEventListener("click", () => {
                        if (typeof window.studentHubSignOut === "function") {
                            window.studentHubSignOut();
                        } else {
                            sessionStorage.removeItem("studentHubSession");
                            sessionStorage.removeItem("studentHubShowWelcome");
                            window.location.href = "login.html";
                        }
                    });
                }
            }
        }

        function readSession() {
            try {
                return JSON.parse(sessionStorage.getItem("studentHubSession") || "null");
            } catch (error) {
                console.warn("Could not read the current StudentHub session.", error);
                return null;
            }
        }

        updateAccountUI();
        window.addEventListener("studenthub:auth-change", event => {
            updateAccountUI(event.detail?.user || null);
        });

        const toast = document.createElement("div");
        toast.className = "toast";
        toast.setAttribute("role", "status");
        document.body.appendChild(toast);

        window.showToast = message => {
            toast.textContent = message;
            toast.classList.add("show");

            clearTimeout(window.__toastTimer);

            window.__toastTimer = setTimeout(() => {
                toast.classList.remove("show");
            }, 2300);
        };

    }

    document.readyState === "loading"
        ? document.addEventListener("DOMContentLoaded", init)
        : init();
})();