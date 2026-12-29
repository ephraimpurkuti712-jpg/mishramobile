(function () {
  const root = document.getElementById("app");
  const state = {
    user: null,
    tab: "overview",
    stats: null,
    earningPointsEnabled: true,
    products: [],
    orders: [],
    repairs: [],
    careVideos: [],
    posts: [],
    users: [],
    loginError: "",
    loginEmail: "",
    loginShowPw: false,
    loginBusy: false,
    modal: null, // { type: 'product' | 'care' | 'blog', item: obj | null }
    toast: ""
  };

  let toastTimer = null;

  function showToast(msg) {
    state.toast = msg;
    render();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      state.toast = "";
      render();
    }, 3000);
  }

  function el(tag, props, ...children) {
    const node = document.createElement(tag);
    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (v === undefined || v === null || v === false) continue;
        if (k === "className") node.className = v;
        else if (k === "checked" || k === "selected" || k === "disabled" || k === "required") node[k] = Boolean(v);
        else if (k === "value") node.value = v;
        else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
        else node.setAttribute(k, String(v));
      }
    }
    for (const child of children.flat()) {
      if (child === undefined || child === null || child === false) continue;
      node.appendChild(typeof child === "string" || typeof child === "number" ? document.createTextNode(String(child)) : child);
    }
    return node;
  }

  async function api(path, opts = {}) {
    const res = await fetch(path, {
      credentials: "same-origin",
      headers: opts.body ? { "Content-Type": "application/json" } : {},
      ...opts,
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  }

  function formatRs(n) {
    return "Rs. " + Math.round(Number(n) || 0).toLocaleString();
  }

  const PRODUCT_CATEGORIES = [
    { value: "audio", label: "Audio" },
    { value: "speakers", label: "Speakers" },
    { value: "chargers", label: "Charger" },
    { value: "backup", label: "BackUp" },
    { value: "creator-gear", label: "Creator Gear" },
    { value: "grooming", label: "Personal Care" },
    { value: "smartwatches", label: "Smart Watch" },
    { value: "gadgets", label: "Others (Gadgets)" },
    { value: "accessories", label: "Others (Accessories)" },
    { value: "repair", label: "Others (Repair)" }
  ];

  const CATEGORY_ALIASES = {
    microphones: "creator-gear"
  };

  function getCategoryValue(raw) {
    const key = String(raw || "gadgets").trim().toLowerCase();
    return CATEGORY_ALIASES[key] || key;
  }

  function getCategoryLabel(raw) {
    const val = getCategoryValue(raw);
    const found = PRODUCT_CATEGORIES.find((c) => c.value === val);
    return found ? found.label : (raw || "Others");
  }

  function extractGoogleDriveId(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return "";
    let parsed;
    try {
      parsed = new URL(rawUrl.trim());
    } catch {
      return "";
    }
    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    if (host !== "drive.google.com" && host !== "drive.usercontent.google.com" && host !== "docs.google.com") {
      return "";
    }
    const fileMatch = /\/file\/d\/([A-Za-z0-9_-]{10,})/.exec(parsed.pathname);
    if (fileMatch) return fileMatch[1];
    const dMatch = /\/d\/([A-Za-z0-9_-]{10,})/.exec(parsed.pathname);
    if (dMatch) return dMatch[1];
    const idParam = parsed.searchParams.get("id");
    if (idParam && /^[A-Za-z0-9_-]{10,}$/.test(idParam)) return idParam;
    return "";
  }

  function normalizeImg(src) {
    if (!src) return "/assets/logo/Poster.png";
    const trimmed = String(src).trim();
    const driveId = extractGoogleDriveId(trimmed);
    if (driveId) return `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000`;
    if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith("/")) return trimmed;
    return "/" + trimmed.replace(/^\.\//, "");
  }

  function extractYouTubeId(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return "";
    const trimmed = rawUrl.trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) return trimmed;
    let parsed;
    try {
      parsed = new URL(trimmed);
    } catch {
      return "";
    }
    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    let id = "";
    if (host === "youtu.be") {
      id = parsed.pathname.split("/").filter(Boolean)[0] || "";
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "music.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (parsed.pathname === "/watch") {
        id = parsed.searchParams.get("v") || "";
      } else if (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live" || parts[0] === "v") {
        id = parts[1] || "";
      }
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
  }

  async function loadDashboardData() {
    const [statsRes, prodRes, ordRes, repRes, careRes, blogRes, userRes] = await Promise.all([
      api("/api/admin/stats"),
      api("/api/admin/products"),
      api("/api/admin/orders"),
      api("/api/admin/repairs"),
      api("/api/admin/care-videos"),
      api("/api/admin/blog"),
      api("/api/admin/users")
    ]);
    state.stats = statsRes.stats;
    state.earningPointsEnabled = statsRes.stats?.earningPointsEnabled !== false;
    state.products = prodRes.products;
    state.orders = ordRes.orders;
    state.repairs = repRes.repairs;
    state.careVideos = careRes.videos || [];
    state.posts = blogRes.posts;
    state.users = userRes.users;
  }

  async function boot() {
    try {
      const me = await api("/api/auth/me");
      if (me.user && me.user.role === "admin") {
        state.user = me.user;
        await loadDashboardData();
      } else {
        state.user = null;
      }
    } catch {
      state.user = null;
    }
    render();
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value.trim();
    const password = form.password.value;
    state.loginEmail = email;
    state.loginError = "";
    state.loginBusy = true;
    render();
    try {
      const res = await api("/api/auth/login", {
        method: "POST",
        body: { email, password }
      });
      if (!res.user || res.user.role !== "admin") {
        await api("/api/auth/logout", { method: "POST" }).catch(() => {});
        throw new Error("This account does not have admin privileges.");
      }
      state.user = res.user;
      await loadDashboardData();
      showToast(`Signed in as ${res.user.name}`);
    } catch (err) {
      state.loginError = err.message;
    } finally {
      state.loginBusy = false;
      render();
    }
  }

  async function handleLogout() {
    await api("/api/auth/logout", { method: "POST" }).catch(() => {});
    state.user = null;
    state.modal = null;
    render();
  }

  function renderLogin() {
    return el("div", { className: "login-shell" },
      el("div", { className: "login-card" },
        el("div", { className: "login-brand" },
          el("img", { src: "/assets/logo/logo.png", alt: "Mishra Mobile Care", className: "login-logo" }),
          el("h1", null, "Admin Portal"),
          el("p", null, "Sign in to manage products, orders, repairs, and blog posts.")
        ),
        state.loginError && el("div", { className: "alert alert-error" }, state.loginError),
        el("form", { onSubmit: handleLoginSubmit },
          el("div", { className: "form-group" },
            el("label", { for: "admin-email" }, "Admin Email"),
            el("input", { id: "admin-email", name: "email", type: "email", required: true, autocomplete: "username", value: state.loginEmail, onInput: (e) => { state.loginEmail = e.target.value; }, placeholder: "admin@mishramobile.local" })
          ),
          el("div", { className: "form-group" },
            el("label", { for: "admin-password" }, "Password"),
            el("div", { className: "pw-wrap" },
              el("input", { id: "admin-password", name: "password", type: state.loginShowPw ? "text" : "password", required: true, autocomplete: "current-password", placeholder: "Enter admin password" }),
              el("button", {
                type: "button",
                className: "pw-toggle",
                onClick: () => {
                  const pwEl = document.getElementById("admin-password");
                  const curVal = pwEl ? pwEl.value : "";
                  state.loginShowPw = !state.loginShowPw;
                  render();
                  const nextPw = document.getElementById("admin-password");
                  if (nextPw) nextPw.value = curVal;
                }
              }, state.loginShowPw ? "Hide" : "Show")
            )
          ),
          el("button", { type: "submit", className: "btn btn-primary btn-block", disabled: state.loginBusy },
            state.loginBusy ? "Signing in..." : "Sign In to Admin Portal"
          )
        ),
        el("div", { className: "login-footer" },
          el("a", { href: "/" }, "← Back to Storefront")
        )
      )
    );
  }

  function renderOverview() {
    const s = state.stats || {};
    return el("div", null,
      el("div", { className: "kpi-grid" },
        el("div", { className: "kpi-card" },
          el("div", { className: "kpi-label" }, "Total Products"),
          el("div", { className: "kpi-value" }, s.products || 0),
          el("div", { className: "kpi-sub" }, `${s.activeProducts || 0} active on storefront`)
        ),
        el("div", { className: "kpi-card" },
          el("div", { className: "kpi-label" }, "Orders"),
          el("div", { className: "kpi-value" }, s.orders || 0),
          el("div", { className: "kpi-sub" }, `${s.pendingOrders || 0} pending confirmation`)
        ),
        el("div", { className: "kpi-card" },
          el("div", { className: "kpi-label" }, "Revenue (Non-Cancelled)"),
          el("div", { className: "kpi-value" }, formatRs(s.revenue || 0)),
          el("div", { className: "kpi-sub" }, "Calculated from orders table")
        ),
        el("div", { className: "kpi-card" },
          el("div", { className: "kpi-label" }, "Repair Tickets"),
          el("div", { className: "kpi-value" }, s.repairs || 0),
          el("div", { className: "kpi-sub" }, `${s.openRepairs || 0} active tickets`)
        ),
        el("div", { className: "kpi-card" },
          el("div", { className: "kpi-label" }, "Care & Repair Videos"),
          el("div", { className: "kpi-value" }, s.careVideos || 0),
          el("div", { className: "kpi-sub" }, `${s.publishedCareVideos || 0} live on storefront`)
        ),
        el("div", { className: "kpi-card" },
          el("div", { className: "kpi-label" }, "Blog Posts"),
          el("div", { className: "kpi-value" }, s.blogs || 0),
          el("div", { className: "kpi-sub" }, "Tech guides & tips")
        ),
        el("div", { className: "kpi-card" },
          el("div", { className: "kpi-label" }, "Registered Users"),
          el("div", { className: "kpi-value" }, s.users || 0),
          el("div", { className: "kpi-sub" }, "Admins & customers")
        )
      ),
      el("div", { className: "panel" },
        el("div", { className: "panel-head" },
          el("h3", null, "Recent Orders"),
          el("button", { className: "btn btn-secondary btn-sm", onClick: () => { state.tab = "orders"; render(); } }, "View All Orders")
        ),
        state.orders.length === 0
          ? el("div", { className: "empty" }, "No orders yet. Orders placed via the storefront checkout will appear here automatically.")
          : el("div", { className: "table-wrap" },
              el("table", null,
                el("thead", null,
                  el("tr", null, el("th", null, "Order"), el("th", null, "Customer"), el("th", null, "Total"), el("th", null, "Status"))
                ),
                el("tbody", null,
                  state.orders.slice(0, 6).map((o) =>
                    el("tr", null,
                      el("td", null, el("strong", null, o.orderCode)),
                      el("td", null, `${o.customerName} (${o.customerPhone})`),
                      el("td", null, formatRs(o.grandTotal)),
                      el("td", null, el("span", { className: `badge badge-${o.status}` }, o.status))
                    )
                  )
                )
              )
            )
      )
    );
  }

  function calcEarningPoints(p) {
    if (!p || p.earningPointsEnabled === false) return null;
    if (p.earningPoints !== null && p.earningPoints !== undefined && p.earningPoints !== "") {
      const custom = Number(p.earningPoints);
      return Number.isFinite(custom) && custom > 0 ? Math.round(custom * 100) / 100 : null;
    }
    const raw = Number(p.price || 0) * 0.01;
    if (raw <= 0) return null;
    const rounded = Math.round(raw);
    return rounded > 0 ? rounded : Math.round(raw * 100) / 100;
  }

  function renderProducts() {
    return el("div", { className: "panel" },
      el("div", { className: "panel-head" },
        el("h3", null, `Products (${state.products.length})`),
        el("div", { className: "head-actions" },
          el("button", {
            type: "button",
            className: `btn-pts-toggle ${state.earningPointsEnabled ? "is-on" : "is-off"}`,
            title: "Show or hide Earning Points on all storefront product cards",
            onClick: async () => {
              const next = !state.earningPointsEnabled;
              try {
                await api("/api/admin/settings", { method: "PUT", body: { earningPointsEnabled: next } });
                state.earningPointsEnabled = next;
                if (state.stats) state.stats.earningPointsEnabled = next;
                showToast(next ? "Earning Points enabled on all cards." : "Earning Points hidden from all cards.");
              } catch (err) {
                showToast(err.message);
              }
            }
          }, state.earningPointsEnabled ? "Earning Points: ON" : "Earning Points: OFF"),
          el("button", { className: "btn btn-primary btn-sm", onClick: () => { state.modal = { type: "product", item: null }; render(); } }, "+ Add Product")
        )
      ),
      state.products.length === 0
        ? el("div", { className: "empty" }, "No products found.")
        : el("div", { className: "table-wrap" },
            el("table", null,
              el("thead", null,
                el("tr", null, el("th", null, "Image"), el("th", null, "Product"), el("th", null, "Category"), el("th", null, "Price"), el("th", null, "Earning Points"), el("th", null, "Stock"), el("th", null, "Status"), el("th", null, "Actions"))
              ),
              el("tbody", null,
                state.products.map((p) => {
                  const pts = calcEarningPoints(p);
                  const isCustom = p.earningPoints !== null && p.earningPoints !== undefined;
                  const ptsLabel = !state.earningPointsEnabled
                    ? "Global Off"
                    : pts === null
                      ? "Off"
                      : `+${pts} pts${isCustom ? " (custom)" : " (1%)"}`;
                  return el("tr", null,
                    el("td", null, el("img", { src: normalizeImg(p.image), alt: p.name, className: "thumb" })),
                    el("td", null, el("strong", null, p.name), el("div", { style: "font-size:11px;color:#64748b" }, p.brand)),
                    el("td", null, getCategoryLabel(p.category)),
                    el("td", null, formatRs(p.price)),
                    el("td", null,
                      el("button", {
                        type: "button",
                        className: `btn-pts-toggle ${state.earningPointsEnabled && pts !== null ? "is-on" : "is-off"}`,
                        title: p.earningPointsEnabled === false ? "Click to add Earning Points back" : "Click to remove Earning Points from this product",
                        onClick: async () => {
                          const nextEnabled = p.earningPointsEnabled === false;
                          try {
                            await api(`/api/admin/products/${encodeURIComponent(p.id)}`, {
                              method: "PUT",
                              body: { earningPointsEnabled: nextEnabled }
                            });
                            await loadDashboardData();
                            showToast(nextEnabled ? `Earning Points added to "${p.name}".` : `Earning Points removed from "${p.name}".`);
                          } catch (err) {
                            showToast(err.message);
                          }
                        }
                      }, ptsLabel)
                    ),
                    el("td", null, String(p.stock)),
                    el("td", null, el("span", { className: `badge ${p.active ? "badge-active" : "badge-hidden"}` }, p.active ? "Active" : "Hidden")),
                    el("td", null,
                      el("div", { className: "actions-cell" },
                        el("button", { className: "btn btn-secondary btn-sm", onClick: () => { state.modal = { type: "product", item: p }; render(); } }, "Edit"),
                        el("button", {
                          className: "btn btn-danger btn-sm",
                          onClick: async () => {
                            if (!confirm(`Delete "${p.name}"?`)) return;
                            try {
                              await api(`/api/admin/products/${encodeURIComponent(p.id)}`, { method: "DELETE" });
                              await loadDashboardData();
                              showToast("Product deleted.");
                            } catch (err) {
                              showToast(err.message);
                            }
                          }
                        }, "Delete")
                      )
                    )
                  );
                })
              )
            )
          )
    );
  }

  function renderOrders() {
    const statuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
    return el("div", { className: "panel" },
      el("div", { className: "panel-head" }, el("h3", null, `Orders (${state.orders.length})`)),
      state.orders.length === 0
        ? el("div", { className: "empty" }, "No customer orders recorded yet.")
        : el("div", { className: "table-wrap" },
            el("table", null,
              el("thead", null,
                el("tr", null, el("th", null, "Code"), el("th", null, "Customer"), el("th", null, "Items"), el("th", null, "Total"), el("th", null, "Status"), el("th", null, "Actions"))
              ),
              el("tbody", null,
                state.orders.map((o) =>
                  el("tr", null,
                    el("td", null, el("strong", null, o.orderCode), el("div", { style: "font-size:11px;color:#64748b" }, new Date(o.createdAt).toLocaleString())),
                    el("td", null, el("strong", null, o.customerName), el("div", { style: "font-size:11px;color:#64748b" }, `${o.customerPhone} • ${o.deliveryAddress}`)),
                    el("td", null, o.items.map((it) => `${it.name} ×${it.qty}`).join(", ")),
                    el("td", null, formatRs(o.grandTotal)),
                    el("td", null,
                      el("select", {
                        className: "inline-select",
                        onChange: async (e) => {
                          try {
                            await api(`/api/admin/orders/${encodeURIComponent(o.id)}`, { method: "PATCH", body: { status: e.target.value } });
                            await loadDashboardData();
                            showToast(`Order ${o.orderCode} updated to ${e.target.value}.`);
                          } catch (err) {
                            showToast(err.message);
                          }
                        }
                      }, statuses.map((st) => el("option", { value: st, selected: o.status === st }, st)))
                    ),
                    el("td", null,
                      el("button", {
                        className: "btn btn-danger btn-sm",
                        onClick: async () => {
                          if (!confirm(`Delete order ${o.orderCode}?`)) return;
                          await api(`/api/admin/orders/${encodeURIComponent(o.id)}`, { method: "DELETE" });
                          await loadDashboardData();
                          showToast("Order deleted.");
                        }
                      }, "Delete")
                    )
                  )
                )
              )
            )
          )
    );
  }

  function renderRepairs() {
    const statuses = ["new", "diagnosing", "repairing", "ready", "completed", "cancelled"];
    return el("div", { className: "panel" },
      el("div", { className: "panel-head" }, el("h3", null, `Repair Tickets (${state.repairs.length})`)),
      state.repairs.length === 0
        ? el("div", { className: "empty" }, "No repair tickets submitted yet.")
        : el("div", { className: "table-wrap" },
            el("table", null,
              el("thead", null,
                el("tr", null, el("th", null, "Ticket"), el("th", null, "Customer"), el("th", null, "Device"), el("th", null, "Issue"), el("th", null, "Status"), el("th", null, "Actions"))
              ),
              el("tbody", null,
                state.repairs.map((r) =>
                  el("tr", null,
                    el("td", null, el("strong", null, r.ticket_code)),
                    el("td", null, el("strong", null, r.customer_name), el("div", { style: "font-size:11px;color:#64748b" }, r.customer_phone)),
                    el("td", null, `${r.brand} ${r.model}`),
                    el("td", null, r.issue),
                    el("td", null,
                      el("select", {
                        className: "inline-select",
                        onChange: async (e) => {
                          await api(`/api/admin/repairs/${encodeURIComponent(r.id)}`, { method: "PATCH", body: { status: e.target.value } });
                          await loadDashboardData();
                          showToast(`Ticket ${r.ticket_code} updated.`);
                        }
                      }, statuses.map((st) => el("option", { value: st, selected: r.status === st }, st)))
                    ),
                    el("td", null,
                      el("button", {
                        className: "btn btn-danger btn-sm",
                        onClick: async () => {
                          if (!confirm(`Delete ticket ${r.ticket_code}?`)) return;
                          await api(`/api/admin/repairs/${encodeURIComponent(r.id)}`, { method: "DELETE" });
                          await loadDashboardData();
                          showToast("Repair ticket deleted.");
                        }
                      }, "Delete")
                    )
                  )
                )
              )
            )
          )
    );
  }

  function renderCareVideos() {
    return el("div", { className: "panel" },
      el("div", { className: "panel-head" },
        el("h3", null, `Care & Repair Videos (${state.careVideos.length})`),
        el("button", { className: "btn btn-primary btn-sm", onClick: () => { state.modal = { type: "care", item: null }; render(); } }, "+ Add YouTube Video")
      ),
      state.careVideos.length === 0
        ? el("div", { className: "empty" }, "No Care & Repair videos yet. Click \"+ Add YouTube Video\" to share a link on the main website.")
        : el("div", { className: "table-wrap" },
            el("table", null,
              el("thead", null,
                el("tr", null, el("th", null, "Preview"), el("th", null, "Title & Source"), el("th", null, "Section"), el("th", null, "Order"), el("th", null, "Status"), el("th", null, "Actions"))
              ),
              el("tbody", null,
                state.careVideos.map((v) => {
                  const ytId = v.youtubeId || extractYouTubeId(v.video);
                  return el("tr", null,
                    el("td", null, el("img", { src: normalizeImg(v.thumb), alt: v.title, className: "thumb-video" })),
                    el("td", null,
                      el("strong", null, v.title),
                      el("div", { className: "video-meta" },
                        el("span", { className: `source-pill ${ytId ? "source-yt" : "source-mp4"}` }, ytId ? "YouTube" : "Local MP4"),
                        ytId
                          ? el("a", { href: `https://www.youtube.com/watch?v=${ytId}`, target: "_blank", rel: "noopener noreferrer", className: "video-link" }, "Open on YouTube ↗")
                          : el("span", { className: "field-hint" }, v.video)
                      )
                    ),
                    el("td", null, el("span", { className: `badge ${v.section === "repair" ? "badge-repair" : "badge-care"}` }, v.section === "repair" ? "Repairing Your Mobile" : "Care Your Mobile")),
                    el("td", null, String(v.sortOrder ?? 0)),
                    el("td", null, el("span", { className: `badge ${v.published ? "badge-active" : "badge-hidden"}` }, v.published ? "Published" : "Hidden")),
                    el("td", null,
                      el("div", { className: "actions-cell" },
                        el("button", { className: "btn btn-secondary btn-sm", onClick: () => { state.modal = { type: "care", item: v }; render(); } }, "Edit"),
                        el("button", {
                          className: "btn btn-danger btn-sm",
                          onClick: async () => {
                            if (!confirm(`Delete video "${v.title}"?`)) return;
                            try {
                              await api(`/api/admin/care-videos/${encodeURIComponent(v.id)}`, { method: "DELETE" });
                              await loadDashboardData();
                              showToast("Video deleted.");
                            } catch (err) {
                              showToast(err.message);
                            }
                          }
                        }, "Delete")
                      )
                    )
                  );
                })
              )
            )
          )
    );
  }

  function renderCareVideoModal(item) {
    const isEdit = Boolean(item);
    const initialYtId = item ? (item.youtubeId || extractYouTubeId(item.video)) : "";
    const updatePreview = (raw) => {
      const box = document.getElementById("yt-preview-box");
      const img = document.getElementById("yt-preview-img");
      if (!box || !img) return;
      const ytId = extractYouTubeId(raw);
      if (ytId) {
        img.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
        box.classList.remove("is-hidden");
      } else {
        img.src = "";
        box.classList.add("is-hidden");
      }
    };

    return el("div", { className: "modal-backdrop", onClick: () => { state.modal = null; render(); } },
      el("div", { className: "modal", onClick: (e) => e.stopPropagation() },
        el("div", { className: "modal-head" },
          el("h3", null, isEdit ? "Edit Care & Repair Video" : "Add Care & Repair Video"),
          el("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: () => { state.modal = null; render(); } }, "Close")
        ),
        el("form", {
          onSubmit: async (e) => {
            e.preventDefault();
            const f = e.target;
            const payload = {
              title: f.title.value.trim(),
              section: f.section.value,
              video: f.video.value.trim(),
              thumb: f.thumb.value.trim(),
              sortOrder: Number(f.sortOrder.value || 0),
              published: f.published.checked
            };
            try {
              if (isEdit) {
                await api(`/api/admin/care-videos/${encodeURIComponent(item.id)}`, { method: "PUT", body: payload });
              } else {
                await api("/api/admin/care-videos", { method: "POST", body: payload });
              }
              state.modal = null;
              await loadDashboardData();
              showToast(isEdit ? "Video updated on storefront." : "YouTube video published to Care & Repair!");
            } catch (err) {
              showToast(err.message);
            }
          }
        },
          el("div", { className: "form-group" },
            el("label", null, "Video Title"),
            el("input", { name: "title", required: true, placeholder: "e.g. How to Replace iPhone Battery Safely", value: item?.title || "" })
          ),
          el("div", { className: "form-row" },
            el("div", { className: "form-group" },
              el("label", null, "Storefront Row"),
              el("select", { name: "section" },
                el("option", { value: "care", selected: (item?.section || "care") === "care" }, "Care Your Mobile"),
                el("option", { value: "repair", selected: item?.section === "repair" }, "Repairing Your Mobile")
              )
            ),
            el("div", { className: "form-group" },
              el("label", null, "Display Order"),
              el("input", { name: "sortOrder", type: "number", min: "0", value: item ? (item.sortOrder ?? 0) : 0 }),
              el("div", { className: "field-hint" }, "Lower number shows first (0 = top).")
            )
          ),
          el("div", { className: "form-group" },
            el("label", null, "YouTube Video Link (or assets/ video path)"),
            el("input", {
              name: "video",
              required: true,
              placeholder: "https://www.youtube.com/watch?v=... or https://youtu.be/... or /shorts/...",
              value: item?.video || "",
              onInput: (e) => updatePreview(e.target.value)
            }),
            el("div", { className: "field-hint" }, "Supports youtube.com/watch, youtu.be, Shorts, and embed links."),
            el("div", { id: "yt-preview-box", className: `yt-preview ${initialYtId ? "" : "is-hidden"}` },
              el("img", { id: "yt-preview-img", src: initialYtId ? `https://i.ytimg.com/vi/${initialYtId}/hqdefault.jpg` : "", alt: "YouTube thumbnail preview" })
            )
          ),
          el("div", { className: "form-group" },
            el("label", null, "Custom Thumbnail URL / Path (optional)"),
            el("input", { name: "thumb", placeholder: "Leave blank to auto-use the YouTube thumbnail", value: item && !initialYtId ? (item.thumb || "") : (item?.thumb && !item.thumb.includes("i.ytimg.com") ? item.thumb : "") }),
            el("div", { className: "field-hint" }, "For YouTube videos, leaving this blank uses the official YouTube thumbnail automatically.")
          ),
          el("label", { className: "checkbox-row" },
            el("input", { type: "checkbox", name: "published", checked: item ? item.published : true }),
            "Published on main website"
          ),
          el("div", { className: "modal-actions" },
            el("button", { type: "button", className: "btn btn-secondary", onClick: () => { state.modal = null; render(); } }, "Cancel"),
            el("button", { type: "submit", className: "btn btn-primary" }, isEdit ? "Save Video" : "Publish Video")
          )
        )
      )
    );
  }

  function renderBlog() {
    return el("div", { className: "panel" },
      el("div", { className: "panel-head" },
        el("h3", null, `Blog Posts (${state.posts.length})`),
        el("button", { className: "btn btn-primary btn-sm", onClick: () => { state.modal = { type: "blog", item: null }; render(); } }, "+ New Post")
      ),
      state.posts.length === 0
        ? el("div", { className: "empty" }, "No blog posts yet.")
        : el("div", { className: "table-wrap" },
            el("table", null,
              el("thead", null,
                el("tr", null, el("th", null, "Image"), el("th", null, "Title"), el("th", null, "Category"), el("th", null, "Date"), el("th", null, "Status"), el("th", null, "Actions"))
              ),
              el("tbody", null,
                state.posts.map((b) =>
                  el("tr", null,
                    el("td", null, el("img", { src: normalizeImg(b.image), alt: b.title, className: "thumb" })),
                    el("td", null, el("strong", null, b.title), el("div", { style: "font-size:11px;color:#64748b" }, b.author)),
                    el("td", null, b.category),
                    el("td", null, b.date),
                    el("td", null, el("span", { className: `badge ${b.published ? "badge-active" : "badge-hidden"}` }, b.published ? "Published" : "Draft")),
                    el("td", null,
                      el("div", { className: "actions-cell" },
                        el("button", { className: "btn btn-secondary btn-sm", onClick: () => { state.modal = { type: "blog", item: b }; render(); } }, "Edit"),
                        el("button", {
                          className: "btn btn-danger btn-sm",
                          onClick: async () => {
                            if (!confirm(`Delete blog post "${b.title}"?`)) return;
                            await api(`/api/admin/blog/${encodeURIComponent(b.id)}`, { method: "DELETE" });
                            await loadDashboardData();
                            showToast("Blog post deleted.");
                          }
                        }, "Delete")
                      )
                    )
                  )
                )
              )
            )
          )
    );
  }

  function renderUsers() {
    return el("div", { className: "panel" },
      el("div", { className: "panel-head" }, el("h3", null, `Users (${state.users.length})`)),
      el("div", { className: "table-wrap" },
        el("table", null,
          el("thead", null,
            el("tr", null, el("th", null, "Name"), el("th", null, "Email"), el("th", null, "Role"), el("th", null, "Provider"), el("th", null, "Joined"))
          ),
          el("tbody", null,
            state.users.map((u) =>
              el("tr", null,
                el("td", null, el("strong", null, u.name)),
                el("td", null, u.email),
                el("td", null, el("span", { className: `badge ${u.role === "admin" ? "badge-admin" : ""}` }, u.role)),
                el("td", null, u.provider),
                el("td", null, u.joined)
              )
            )
          )
        )
      )
    );
  }

  function renderProductModal(item) {
    const isEdit = Boolean(item);
    const updatePtsHint = (form) => {
      const hint = document.getElementById("pts-auto-hint");
      if (!hint || !form) return;
      const priceVal = Number(form.price.value || 0);
      const customRaw = form.earningPoints.value.trim();
      const autoPts = priceVal > 0 ? (Math.round(priceVal * 0.01) || Math.round(priceVal * 0.01 * 100) / 100) : 0;
      if (!form.earningPointsEnabled.checked) {
        hint.textContent = "Hidden on this product card.";
      } else if (customRaw !== "") {
        const c = Number(customRaw);
        hint.textContent = c > 0 ? `Custom value: +${c} points (auto 1% would be +${autoPts} pts).` : "Set to 0 — hidden on this product card.";
      } else {
        hint.textContent = `Auto 1% of Rs. ${priceVal.toLocaleString()} = +${autoPts} Earning Points.`;
      }
    };
    const initialAutoPts = item?.price ? (Math.round(Number(item.price) * 0.01) || Math.round(Number(item.price) * 0.01 * 100) / 100) : 0;

    return el("div", { className: "modal-backdrop", onClick: () => { state.modal = null; render(); } },
      el("div", { className: "modal", onClick: (e) => e.stopPropagation() },
        el("div", { className: "modal-head" },
          el("h3", null, isEdit ? "Edit Product" : "Add Product"),
          el("button", { className: "btn btn-secondary btn-sm", onClick: () => { state.modal = null; render(); } }, "Close")
        ),
        el("form", {
          onSubmit: async (e) => {
            e.preventDefault();
            const f = e.target;
            const payload = {
              name: f.name.value,
              brand: f.brand.value,
              category: f.category.value,
              price: Number(f.price.value),
              originalPrice: f.originalPrice.value ? Number(f.originalPrice.value) : "",
              discount: f.discount.value,
              badge: f.badge.value,
              stock: Number(f.stock.value || 0),
              image: f.image.value,
              desc: f.desc.value,
              specs: f.specs.value,
              earningPointsEnabled: f.earningPointsEnabled.checked,
              earningPoints: f.earningPoints.value.trim() === "" ? "" : Number(f.earningPoints.value),
              active: f.active.checked
            };
            try {
              if (isEdit) {
                await api(`/api/admin/products/${encodeURIComponent(item.id)}`, { method: "PUT", body: payload });
              } else {
                await api("/api/admin/products", { method: "POST", body: payload });
              }
              state.modal = null;
              await loadDashboardData();
              showToast(isEdit ? "Product updated." : "Product created.");
            } catch (err) {
              showToast(err.message);
            }
          }
        },
          el("div", { className: "form-group" },
            el("label", null, "Product Name"),
            el("input", { name: "name", required: true, value: item?.name || "" })
          ),
          el("div", { className: "form-row" },
            el("div", { className: "form-group" },
              el("label", null, "Brand"),
              el("input", { name: "brand", required: true, value: item?.brand || "" })
            ),
            el("div", { className: "form-group" },
              el("label", null, "Category"),
              el("select", { name: "category" },
                PRODUCT_CATEGORIES.map((c) =>
                  el("option", { value: c.value, selected: getCategoryValue(item?.category || "gadgets") === c.value }, c.label)
                )
              )
            )
          ),
          el("div", { className: "form-row" },
            el("div", { className: "form-group" },
              el("label", null, "Price (Rs.)"),
              el("input", { name: "price", type: "number", min: "0", required: true, value: item?.price ?? "", onInput: (e) => updatePtsHint(e.target.form) })
            ),
            el("div", { className: "form-group" },
              el("label", null, "Original Price (Rs.)"),
              el("input", { name: "originalPrice", type: "number", min: "0", value: item?.originalPrice ?? "" })
            )
          ),
          el("div", { className: "form-row" },
            el("div", { className: "form-group" },
              el("label", null, "Discount Label"),
              el("input", { name: "discount", placeholder: "e.g. 25% OFF", value: item?.discount || "" })
            ),
            el("div", { className: "form-group" },
              el("label", null, "Stock Qty"),
              el("input", { name: "stock", type: "number", min: "0", value: item?.stock ?? 25 })
            )
          ),
          el("div", { className: "form-row" },
            el("div", { className: "form-group" },
              el("label", null, "Badge"),
              el("input", { name: "badge", placeholder: "BEST SELLER", value: item?.badge || "" })
            ),
            el("div", { className: "form-group" },
              el("label", null, "Image Path / URL"),
              el("input", {
                id: "product-img-input",
                name: "image",
                value: item?.image || "assets/logo/Poster.png",
                placeholder: "assets/... or https://... or Google Drive share link",
                onInput: (e) => {
                  const preview = document.getElementById("product-img-preview");
                  const errNote = document.getElementById("product-img-error");
                  if (errNote) errNote.style.display = "none";
                  if (preview) {
                    preview.style.display = "block";
                    preview.src = normalizeImg(e.target.value);
                  }
                }
              }),
              el("div", { style: "display:flex;align-items:center;gap:8px;margin-top:6px" },
                el("label", { className: "btn btn-secondary btn-sm", style: "cursor:pointer;margin:0" },
                  "Upload Image File",
                  el("input", {
                    type: "file",
                    accept: "image/png,image/jpeg,image/webp,image/gif",
                    style: "display:none",
                    onChange: async (e) => {
                      const file = e.target.files && e.target.files[0];
                      if (!file) return;
                      if (file.size > 5 * 1024 * 1024) {
                        showToast("Image must be 5 MB or smaller.");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onload = async () => {
                        try {
                          const res = await api("/api/admin/upload-image", {
                            method: "POST",
                            body: { dataUrl: reader.result }
                          });
                          const input = document.getElementById("product-img-input");
                          const preview = document.getElementById("product-img-preview");
                          const errNote = document.getElementById("product-img-error");
                          if (input) input.value = res.url;
                          if (preview) preview.src = normalizeImg(res.url);
                          if (errNote) errNote.style.display = "none";
                          showToast("Image uploaded!");
                        } catch (err) {
                          showToast(err.message);
                        }
                      };
                      reader.readAsDataURL(file);
                    }
                  })
                ),
                el("span", { className: "field-hint", style: "margin:0" }, "Max 5 MB (PNG, JPG, WEBP)")
              ),
              el("div", { className: "field-hint" }, "Supports local upload, assets/, direct image URLs, and public Google Drive links."),
              el("div", { className: "yt-preview", style: "margin-top:6px" },
                el("img", {
                  id: "product-img-preview",
                  src: normalizeImg(item?.image || "assets/logo/Poster.png"),
                  alt: "Product image preview",
                  style: "max-height:110px;object-fit:contain;border-radius:6px",
                  onLoad: () => {
                    const errNote = document.getElementById("product-img-error");
                    if (errNote) errNote.style.display = "none";
                  },
                  onError: (e) => {
                    const errNote = document.getElementById("product-img-error");
                    if (errNote) {
                      errNote.style.display = "block";
                      errNote.textContent = extractGoogleDriveId(e.target.src) || e.target.src.includes("drive.google.com")
                        ? "⚠️ Google Drive image could not load. Open the file in Google Drive → Share → change 'Restricted' to 'Anyone with the link (Viewer)'."
                        : "⚠️ Image failed to load. Check that the URL points directly to a public image file.";
                    }
                  }
                }),
                el("div", { id: "product-img-error", style: "display:none;margin-top:6px;font-size:12px;font-weight:600;color:#b91c1c;background:#fef2f2;border:1px solid #fecaca;padding:6px 10px;border-radius:6px" })
              )
            )
          ),
          el("div", { className: "form-group" },
            el("label", null, "Description"),
            el("textarea", { name: "desc" }, item?.desc || "")
          ),
          el("div", { className: "form-group" },
            el("label", null, "Specs (one per line)"),
            el("textarea", { name: "specs" }, Array.isArray(item?.specs) ? item.specs.join("\n") : "")
          ),
          el("div", { className: "pts-box" },
            el("label", { className: "checkbox-row" },
              el("input", { type: "checkbox", name: "earningPointsEnabled", checked: item ? item.earningPointsEnabled !== false : true, onChange: (e) => updatePtsHint(e.target.form) }),
              "Show Earning Points on product card (default 1% of price)"
            ),
            el("div", { className: "form-group" },
              el("label", null, "Custom Earning Points (optional)"),
              el("input", {
                name: "earningPoints",
                type: "number",
                min: "0",
                step: "0.01",
                placeholder: "Leave blank for automatic 1% of price",
                value: item?.earningPoints !== null && item?.earningPoints !== undefined ? item.earningPoints : "",
                onInput: (e) => updatePtsHint(e.target.form)
              }),
              el("div", { id: "pts-auto-hint", className: "field-hint" },
                item && item.earningPointsEnabled === false
                  ? "Hidden on this product card."
                  : item?.earningPoints !== null && item?.earningPoints !== undefined
                    ? `Custom value: +${item.earningPoints} points (auto 1% would be +${initialAutoPts} pts).`
                    : `Auto 1% of Rs. ${Number(item?.price || 0).toLocaleString()} = +${initialAutoPts} Earning Points.`
              )
            )
          ),
          el("label", { className: "checkbox-row" },
            el("input", { type: "checkbox", name: "active", checked: item ? item.active : true }),
            "Visible on storefront"
          ),
          el("div", { className: "modal-actions" },
            el("button", { type: "button", className: "btn btn-secondary", onClick: () => { state.modal = null; render(); } }, "Cancel"),
            el("button", { type: "submit", className: "btn btn-primary" }, isEdit ? "Save Changes" : "Create Product")
          )
        )
      )
    );
  }

  function renderBlogModal(item) {
    const isEdit = Boolean(item);
    return el("div", { className: "modal-backdrop", onClick: () => { state.modal = null; render(); } },
      el("div", { className: "modal", onClick: (e) => e.stopPropagation() },
        el("div", { className: "modal-head" },
          el("h3", null, isEdit ? "Edit Blog Post" : "New Blog Post"),
          el("button", { className: "btn btn-secondary btn-sm", onClick: () => { state.modal = null; render(); } }, "Close")
        ),
        el("form", {
          onSubmit: async (e) => {
            e.preventDefault();
            const f = e.target;
            const payload = {
              title: f.title.value,
              category: f.category.value,
              author: f.author.value,
              readTime: f.readTime.value,
              image: f.image.value,
              excerpt: f.excerpt.value,
              body: f.body.value,
              tips: f.tips.value,
              published: f.published.checked
            };
            try {
              if (isEdit) {
                await api(`/api/admin/blog/${encodeURIComponent(item.id)}`, { method: "PUT", body: payload });
              } else {
                await api("/api/admin/blog", { method: "POST", body: payload });
              }
              state.modal = null;
              await loadDashboardData();
              showToast(isEdit ? "Blog post updated." : "Blog post published.");
            } catch (err) {
              showToast(err.message);
            }
          }
        },
          el("div", { className: "form-group" },
            el("label", null, "Title"),
            el("input", { name: "title", required: true, value: item?.title || "" })
          ),
          el("div", { className: "form-row" },
            el("div", { className: "form-group" },
              el("label", null, "Category"),
              el("input", { name: "category", value: item?.category || "Tech Guides" })
            ),
            el("div", { className: "form-group" },
              el("label", null, "Author"),
              el("input", { name: "author", value: item?.author || "Mishra Tech Team" })
            )
          ),
          el("div", { className: "form-row" },
            el("div", { className: "form-group" },
              el("label", null, "Read Time"),
              el("input", { name: "readTime", value: item?.readTime || "3 min read" })
            ),
            el("div", { className: "form-group" },
              el("label", null, "Image Path / URL"),
              el("input", {
                id: "product-img-input",
                name: "image",
                value: item?.image || "assets/logo/Poster.png",
                placeholder: "assets/... or https://... or Google Drive share link",
                onInput: (e) => {
                  const preview = document.getElementById("product-img-preview");
                  const errNote = document.getElementById("product-img-error");
                  if (errNote) errNote.style.display = "none";
                  if (preview) {
                    preview.style.display = "block";
                    preview.src = normalizeImg(e.target.value);
                  }
                }
              }),
              el("div", { style: "display:flex;align-items:center;gap:8px;margin-top:6px" },
                el("label", { className: "btn btn-secondary btn-sm", style: "cursor:pointer;margin:0" },
                  "Upload Image File",
                  el("input", {
                    type: "file",
                    accept: "image/png,image/jpeg,image/webp,image/gif",
                    style: "display:none",
                    onChange: async (e) => {
                      const file = e.target.files && e.target.files[0];
                      if (!file) return;
                      if (file.size > 5 * 1024 * 1024) {
                        showToast("Image must be 5 MB or smaller.");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onload = async () => {
                        try {
                          const res = await api("/api/admin/upload-image", {
                            method: "POST",
                            body: { dataUrl: reader.result }
                          });
                          const input = document.getElementById("product-img-input");
                          const preview = document.getElementById("product-img-preview");
                          const errNote = document.getElementById("product-img-error");
                          if (input) input.value = res.url;
                          if (preview) preview.src = normalizeImg(res.url);
                          if (errNote) errNote.style.display = "none";
                          showToast("Image uploaded!");
                        } catch (err) {
                          showToast(err.message);
                        }
                      };
                      reader.readAsDataURL(file);
                    }
                  })
                ),
                el("span", { className: "field-hint", style: "margin:0" }, "Max 5 MB (PNG, JPG, WEBP)")
              ),
              el("div", { className: "field-hint" }, "Supports local upload, assets/, direct image URLs, and public Google Drive links."),
              el("div", { className: "yt-preview", style: "margin-top:6px" },
                el("img", {
                  id: "product-img-preview",
                  src: normalizeImg(item?.image || "assets/logo/Poster.png"),
                  alt: "Product image preview",
                  style: "max-height:110px;object-fit:contain;border-radius:6px",
                  onLoad: () => {
                    const errNote = document.getElementById("product-img-error");
                    if (errNote) errNote.style.display = "none";
                  },
                  onError: (e) => {
                    const errNote = document.getElementById("product-img-error");
                    if (errNote) {
                      errNote.style.display = "block";
                      errNote.textContent = extractGoogleDriveId(e.target.src) || e.target.src.includes("drive.google.com")
                        ? "⚠️ Google Drive image could not load. Open the file in Google Drive → Share → change 'Restricted' to 'Anyone with the link (Viewer)'."
                        : "⚠️ Image failed to load. Check that the URL points directly to a public image file.";
                    }
                  }
                }),
                el("div", { id: "product-img-error", style: "display:none;margin-top:6px;font-size:12px;font-weight:600;color:#b91c1c;background:#fef2f2;border:1px solid #fecaca;padding:6px 10px;border-radius:6px" })
              )
            )
          ),
          el("div", { className: "form-group" },
            el("label", null, "Excerpt"),
            el("textarea", { name: "excerpt", required: true }, item?.excerpt || "")
          ),
          el("div", { className: "form-group" },
            el("label", null, "Article Paragraphs (one per line)"),
            el("textarea", { name: "body", style: "min-height:130px" }, Array.isArray(item?.body) ? item.body.join("\n\n") : "")
          ),
          el("div", { className: "form-group" },
            el("label", null, "Quick Takeaways (one per line)"),
            el("textarea", { name: "tips" }, Array.isArray(item?.tips) ? item.tips.join("\n") : "")
          ),
          el("label", { className: "checkbox-row" },
            el("input", { type: "checkbox", name: "published", checked: item ? item.published : true }),
            "Published on storefront"
          ),
          el("div", { className: "modal-actions" },
            el("button", { type: "button", className: "btn btn-secondary", onClick: () => { state.modal = null; render(); } }, "Cancel"),
            el("button", { type: "submit", className: "btn btn-primary" }, isEdit ? "Save Post" : "Publish Post")
          )
        )
      )
    );
  }

  function renderDashboard() {
    const tabs = [
      { id: "overview", label: "Overview" },
      { id: "products", label: `Products (${state.products.length})` },
      { id: "orders", label: `Orders (${state.orders.length})` },
      { id: "repairs", label: `Repairs (${state.repairs.length})` },
      { id: "care", label: `Care & Repair (${state.careVideos.length})` },
      { id: "blog", label: `Blog (${state.posts.length})` },
      { id: "users", label: `Users (${state.users.length})` }
    ];

    let view;
    if (state.tab === "products") view = renderProducts();
    else if (state.tab === "orders") view = renderOrders();
    else if (state.tab === "repairs") view = renderRepairs();
    else if (state.tab === "care") view = renderCareVideos();
    else if (state.tab === "blog") view = renderBlog();
    else if (state.tab === "users") view = renderUsers();
    else view = renderOverview();

    return el("div", { className: "layout" },
      el("aside", { className: "sidebar" },
        el("div", { className: "side-brand" },
          el("img", { src: "/assets/logo/logo.png", alt: "Mishra Mobile Care" }),
          el("div", null, el("strong", null, "MISHRA MOBILE"), el("small", null, "Admin Portal"))
        ),
        tabs.map((t) =>
          el("button", {
            className: `nav-btn ${state.tab === t.id ? "active" : ""}`,
            onClick: () => { state.tab = t.id; render(); }
          }, t.label)
        ),
        el("div", { className: "side-spacer" }),
        el("div", { className: "side-user" },
          el("strong", null, state.user.name),
          el("span", null, state.user.email)
        ),
        el("button", { className: "btn btn-secondary btn-sm", onClick: handleLogout }, "Log Out")
      ),
      el("main", { className: "main" },
        el("div", { className: "topbar" },
          el("div", null,
            el("h2", null, tabs.find((t) => t.id === state.tab)?.label.split(" (")[0] || "Overview"),
            el("p", null, "Mishra Mobile Care SQLite backend dashboard")
          ),
          el("div", { className: "topbar-actions" },
            el("button", {
              className: "btn btn-secondary btn-sm",
              onClick: async () => { await loadDashboardData(); showToast("Data refreshed."); }
            }, "Refresh"),
            el("a", { href: "/", className: "btn btn-accent btn-sm", style: "text-decoration:none" }, "Open Storefront ↗")
          )
        ),
        view
      ),
      state.modal?.type === "product" ? renderProductModal(state.modal.item) : null,
      state.modal?.type === "care" ? renderCareVideoModal(state.modal.item) : null,
      state.modal?.type === "blog" ? renderBlogModal(state.modal.item) : null
    );
  }

  function render() {
    root.className = "";
    root.replaceChildren();
    root.appendChild(state.user ? renderDashboard() : renderLogin());
    if (state.toast) {
      root.appendChild(el("div", { className: "toast" }, state.toast));
    }
  }

  boot();
})();
