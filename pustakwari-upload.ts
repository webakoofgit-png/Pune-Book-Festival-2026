import { randomBytes, timingSafeEqual } from "node:crypto";
import { homedir } from "node:os";
import { mkdir, readdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Plugin } from "vite";

export const pustakwariUpload: Plugin = {
  name: "pustakwari-local-upload",
  apply: "serve",
  async configureServer(server) {
    const config = resolve(homedir(), ".config/pbf");
    const passwordFile = resolve(config, "pustakwari-password.txt");
    await mkdir(config, { recursive: true, mode: 0o700 });
    try {
      await writeFile(passwordFile, randomBytes(24).toString("hex") + "\n", {
        flag: "wx",
        mode: 0o600,
      });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    }
    const password = (await readFile(passwordFile, "utf8")).trim();
    if (!password) throw new Error("Missing Pustakwari admin password");
    const expected = Buffer.from(
      "Basic " + Buffer.from("punebookfestival2026:" + password).toString("base64"),
    );
    server.middlewares.use("/admin/pustakwari", async (req, res) => {
      const reply = (status: number, message: string) => {
        res.statusCode = status;
        res.end(message);
      };
      const host = req.headers.host ?? "";
      if (
        !["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress ?? "") ||
        !/^(localhost|127\.0\.0\.1):\d+$/.test(host) ||
        (req.headers["sec-fetch-site"] &&
          !["none", "same-origin"].includes(req.headers["sec-fetch-site"]))
      )
        return reply(403, "Local access only.");
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("X-Frame-Options", "DENY");
      const supplied = Buffer.from(req.headers.authorization ?? "");
      if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
        res.setHeader("WWW-Authenticate", 'Basic realm="Pustakwari admin"');
        return reply(401, "Admin login required.");
      }
      const folder = resolve(server.config.root, "src/assets/pustakwari");
      const validName = /^\d{4}-\d{2}-\d{2}(?:-\d+)?\.pdf$/;
      const version = async (name: string) => {
        const info = await stat(resolve(folder, name));
        return [info.ino, info.mtimeMs, info.size].join("-");
      };
      if (req.method === "GET") {
        try {
          await mkdir(folder, { recursive: true });
          const names = (await readdir(folder, { withFileTypes: true }))
            .filter((entry) => entry.isFile() && validName.test(entry.name))
            .map((entry) => entry.name)
            .sort(
              (a, b) =>
                b.slice(0, 10).localeCompare(a.slice(0, 10)) ||
                Number(a.slice(11, -4) || 1) - Number(b.slice(11, -4) || 1),
            );
          const files = await Promise.all(
            names.map(async (name) => ({ name, version: await version(name) })),
          );
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          return reply(200, adminPage.replace("/*FILES*/", JSON.stringify(files)));
        } catch {
          return reply(500, "Unable to list editions. Refresh to try again.");
        }
      }
      if (req.headers.origin !== "http://" + host) return reply(403, "Local access only.");
      if (req.method === "DELETE") {
        const name = req.headers["x-edition"];
        if (typeof name !== "string" || !validName.test(name))
          return reply(400, "Invalid edition.");
        try {
          if (req.headers["if-match"] !== (await version(name)))
            return reply(409, "This edition changed. Refresh before deleting.");
          await unlink(resolve(folder, name));
          return reply(200, "Deleted");
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code === "ENOENT")
            return reply(404, "This edition is already gone. Refresh the page.");
          return reply(500, "Unable to delete this PDF.");
        }
      }
      if (req.method !== "POST" || req.headers["content-type"] !== "application/pdf")
        return reply(403, "Upload from the local development server only.");

      const date = req.headers["x-issue-date"];
      if (
        typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date
      )
        return reply(400, "Choose a valid issue date.");

      try {
        const chunks: Buffer[] = [];
        let size = 0;
        for await (const chunk of req) {
          size += chunk.length;
          if (size > 24 * 1024 * 1024) return reply(413, "Choose a PDF under 24 MB.");
          chunks.push(chunk);
        }
        const pdf = Buffer.concat(chunks);
        if (!pdf.subarray(0, 5).equals(Buffer.from("%PDF-")) || !pdf.includes("%%EOF"))
          return reply(400, "Choose a complete PDF file.");
        await mkdir(folder, { recursive: true });
        for (let number = 1; ; number++) {
          const id = number === 1 ? date : date + "-" + number;
          try {
            await writeFile(resolve(folder, id + ".pdf"), pdf, { flag: "wx" });
            return reply(201, id);
          } catch (error) {
            if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
          }
        }
      } catch {
        reply(500, "Unable to save the PDF.");
      }
    });
  },
};

const adminPage = `<!doctype html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pustakwari | Local admin</title>
<style>
*{box-sizing:border-box}
:root{--wine:#8c202b;--rule:#e7dfd6;--muted:#716762}
body{margin:0;background:#faf7f1;color:#302320;font:15px/1.5 system-ui}
header{background:white;border-bottom:1px solid var(--rule)}
nav,main{width:min(1120px,92%);margin:auto}
nav,.brand,.bar,li,.actions,button,a{display:flex;align-items:center;gap:10px}
nav,.bar{justify-content:space-between}
nav{min-height:80px}
.brand{font-weight:700;font-size:17px}
img{width:86px;height:46px;object-fit:cover;object-position:left}
a,button{font:600 14px system-ui;text-decoration:none;justify-content:center;color:var(--wine);border:1px solid var(--rule);border-radius:9px;padding:11px 15px;background:white;cursor:pointer}
a:hover,button:hover,.drop:hover,.drop:focus-within{background:#fff6ef;border-color:var(--wine)}
main{padding:44px 0}
h1,h2,p,ul{margin:0}
h1{font:700 clamp(36px,5vw,52px)/1.2 Georgia;color:var(--wine);letter-spacing:-1.5px}
h2{font:700 24px Georgia}
.kicker{font-size:11px;color:var(--wine);font-weight:750;letter-spacing:2px;text-transform:uppercase;margin-bottom:7px}
p,small{color:var(--muted)}
p{margin-top:8px}
.grid{display:grid;grid-template-columns:minmax(315px, .85fr) minmax(0,1.6fr);gap:24px;align-items:start;margin-top:30px}
section,form{min-width:0;background:white;border:1px solid var(--rule);border-radius:16px;box-shadow:0 4px 12px #40241105;overflow:hidden}
.bar{padding:22px 24px;border-bottom:1px solid var(--rule)}
.badge,.count{font:600 12px system-ui;background:#f7f2eb;border-radius:20px;padding:6px 12px;color:#675345}
.badge{background:#edf5ef;color:#326548}
.fields{padding:22px 24px}
label{font-weight:600;font-size:14px;display:block}
input[type=date]{display:block;background:white;color:inherit;border:1px solid #cfc5bb;border-radius:8px;padding:10px;width:100%;font:15px system-ui;margin:7px 0 20px}
.drop{position:relative;border:1.5px dashed #c6aa9e;background:#fdfaf6;border-radius:10px;padding:20px 8px;text-align:center;margin:7px 0 18px;color:var(--wine)}
.drop input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.drop svg{display:block;margin:0 auto 9px;width:26px;height:26px}
small{display:block;font:13px/1.5 system-ui;margin-top:4px}
form button{width:100%;background:var(--wine);color:white;padding:13px;border:0}
form button:hover{background:#70121e}
button:disabled{opacity:.55;cursor:wait}
[role=status],#chosen{overflow-wrap:anywhere;font-size:14px;color:var(--wine)}
#chosen:not(:empty){margin-bottom:16px}
#notice:not(:empty){padding:16px 24px}
ul{list-style:none;padding:0}
li{padding:22px 24px;gap:14px}
li+li{border-top:1px solid var(--rule)}
.pdf{background:#fceeea;border-radius:8px;color:var(--wine);font:bold 11px system-ui;padding:12px 9px}
.actions{margin-left:auto}
.actions button{border-color:transparent;padding:10px}
.actions button:hover{border-color:#e4bbb6}
footer{background:#fdfbf8;border-top:1px solid var(--rule);padding:16px 24px;font-size:13px;color:var(--muted)}
@media(max-width:1030px){li{flex-wrap:wrap}.actions{gap:4px}.bar,li,.fields{padding:18px}}
@media(max-width:850px){.grid{grid-template-columns:1fr}main{padding:26px 0}.brand{font-size:14px}img{width:58px;height:32px}nav{min-height:66px}nav a{font-size:13px;padding:9px}.grid{margin-top:20px;gap:16px}}
@media(max-width:560px){.actions{width:100%;justify-content:space-between}.brand{max-width:175px;line-height:1.2}.badge{padding:5px 8px}li{gap:10px}strong{font-size:14px}}
</style>
<header><nav>
<div class="brand"><img src="/src/assets/logos/pune-book-festival-logo.webp" alt="">Pune Book Festival</div>
<a href="/pustakwari">View newspaper <span aria-hidden="true">↗</span></a>
</nav></header>
<main>
<div class="kicker">Newspaper administration</div>
<div class="bar-title"><h1>Pustakwari</h1></div>
<p>Upload daily issues and manage the editions readers can open.</p>
<div class="grid">
<form>
<div class="bar"><h2>New edition</h2><span class="badge">Local only</span></div>
<div class="fields">
<label>Issue date<input required type="date" name="date"></label>
<label for="pdf">PDF files</label>
<label class="drop">
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V3m-5 5 5-5 5 5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/></svg>
Choose files or drop them here
<small>Up to 24 MB per PDF</small>
<input id="pdf" required type="file" multiple accept="application/pdf,.pdf" name="pdf">
</label>
<div id="chosen" aria-live="polite"></div>
<button>Upload PDF</button>
<small>Each PDF becomes a separate edition for the selected date.</small>
<div role="status"></div>
</div>
</form>
<section>
<div class="bar"><h2>Edition library</h2><span class="count"></span></div>
<div id="notice" role="status"></div>
<ul id="editions"></ul>
<footer><b>Publishing</b> · Changes stay on this Mac until you push to GitHub and Vercel finishes deploying.</footer>
</section>
</div>
</main>
<script>
const files = /*FILES*/;
const count = document.querySelector(".count");
function updateCount(){
  const n = list.children.length;
  count.textContent = n + (n === 1 ? " edition" : " editions");
}
const list = document.querySelector("#editions");
const notice = document.querySelector("#notice");
const dates = new Intl.DateTimeFormat("en-IN",{dateStyle:"long",timeZone:"UTC"});
if (!files.length) notice.textContent = "No editions uploaded.";
for (const {name,version} of files) {
  const row = document.createElement("li");
  const link = document.createElement("a");
  link.href = "/src/assets/pustakwari/" + name;
  link.target = "_blank";
  link.rel = "noopener";
  const label = dates.format(new Date(name.slice(0,10))) + " · Edition " + (name.slice(11,-4) || "1");
  link.textContent = "Preview ↗";
  link.setAttribute("aria-label","Preview " + label);
  const icon = document.createElement("span");
  icon.className = "pdf";
  icon.textContent = "PDF";
  const info = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = label;
  const filename = document.createElement("small");
  filename.textContent = name;
  info.append(title,filename);
  const remove = document.createElement("button");
  remove.textContent = "Delete";
  remove.setAttribute("aria-label","Delete " + label);
  remove.onclick = async () => {
    if (!confirm("Delete " + label + " (" + name + ") from this project?")) return;
    remove.disabled = true;
    try {
      const response = await fetch(location.pathname,{method:"DELETE",headers:{"X-Edition":name,"If-Match":version}});
      if (!response.ok) {
        notice.textContent = await response.text();
        return;
      }
      row.remove();
      updateCount();
      notice.textContent = label + " deleted locally." + (list.children.length ? "" : " No editions left.");
    } catch {
      notice.textContent = "Could not verify deletion. Refresh the page to check.";
    } finally { remove.disabled = false; }
  };
  const actions = document.createElement("div");
  actions.className = "actions";
  actions.append(link,remove);
  row.append(icon,info,actions);
  list.append(row);
}
updateCount();
const form = document.querySelector("form");
const picker = form.elements.pdf;
picker.onchange = () => {
  const chosen = document.querySelector("#chosen");
  chosen.replaceChildren();
  const selected = Array.from(picker.files);
  picker.setCustomValidity(selected.some(file=>file.size>24*1024*1024) ? "Each PDF must be 24 MB or smaller." : "");
  for(const file of selected){
    const line = document.createElement("div");
    line.textContent = file.name + " · " + (file.size/1048576).toFixed(1) + " MB";
    chosen.append(line);
  }
  if(!picker.validity.valid) picker.reportValidity();
};
const statusBox = form.querySelector("[role=status]");
form.onsubmit = async event => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  statusBox.textContent = "";
  try {
    for (const file of form.elements.pdf.files) {
      const line = document.createElement("p");
      statusBox.append(line);
      line.textContent = file.name + " — uploading…";
      const response = await fetch(location.pathname, {
        method:"POST", headers:{"Content-Type":"application/pdf","X-Issue-Date":form.elements.date.value}, body:file
      });
      const result = await response.text();
      if(response.status !== 201) {
        line.textContent = file.name + " — " + result + " Retry only unsaved files.";
        return;
      }
      line.textContent = file.name + " — saved";
      sessionStorage.setItem("pustakwari-upload", result);
    }
    location.assign("/pustakwari");
  } catch {
    statusBox.append("Upload interrupted. Check the archive before retrying.");
  } finally { button.disabled = false; }
};
</script></html>`;
