import { randomBytes, timingSafeEqual } from "node:crypto";
import { homedir } from "node:os";
import { mkdir, readFile, writeFile } from "node:fs/promises";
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
      if (req.method === "GET") {
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        return reply(200, adminPage);
      }
      if (
        req.method !== "POST" ||
        req.headers.origin !== "http://" + host ||
        req.headers["content-type"] !== "application/pdf"
      )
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
        const folder = resolve(server.config.root, "src/assets/pustakwari");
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
body{background:#fbf7ef;color:#291916;font:17px/1.5 system-ui;margin:8vh auto;padding:0 5%;max-width:38rem}
a,h1{color:#8c202b}h1{font: bold 2.5rem Georgia}
form{padding:1.5rem;background:white;border:1px solid #ded3c4;border-radius:14px}
label{display:block;font-weight:600}input,button{font:inherit;max-width:100%;display:block;margin:.5rem 0 1.5rem}
button{background:#8c202b;color:white;border:0;padding:.7rem 1.2rem;border-radius:8px;cursor:pointer;margin-bottom:0}
button:disabled{opacity:.6}
</style>
<main>
<a href="/pustakwari">← Back to Pustakwari</a>
<h1>Upload editions</h1>
<p>Choose one or more PDFs for a single date, up to 24 MB each. Each file adds a separate edition. Redeploy to publish.</p>
<form>
<label>Issue date<input required type="date" name="date"></label>
<label>PDF files<input required type="file" multiple accept="application/pdf,.pdf" name="pdf"></label>
<button>Upload PDF</button>
<div role="status"></div>
</form>
</main>
<script>
const form = document.querySelector("form");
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
