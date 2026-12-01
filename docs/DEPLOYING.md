# Publishing the site

This guide covers, in order:

1. [Putting the code on GitHub for the first time](#1-first-time-put-the-code-on-github)
2. [Turning on GitHub Pages](#2-first-time-turn-on-github-pages)
3. [Publishing changes after that](#3-everyday-publishing-changes)
4. [Using a domain bought on Namecheap](#4-using-a-custom-domain-from-namecheap)
5. [Troubleshooting](#5-troubleshooting)

Steps 1, 2 and 4 are one-time setup. Day to day, you only need step 3.

> Commands go in **Terminal**, run from the project folder
> (`cd ~/Engineering/painted-sage`). You can also ask Claude Code to do any of
> these steps for you, e.g. "walk me through publishing to GitHub Pages."

---

## 1. First time: put the code on GitHub

Check these first:

- `npm run build` finishes without errors.
- `.github/workflows/deploy.yml` exists. This is the automatic publisher.
- `package-lock.json` exists. It's created by `npm install`, and the publisher
  needs it.

Then:

```bash
git init
git add .
git commit -m "Initial site"
gh repo create painted-sage --public --source=. --push
```

The last command creates a **public** repository called `painted-sage` on your
GitHub account and uploads the code. On the free GitHub plan, Pages only works
with public repositories.

> `.gitignore` keeps `node_modules/`, `dist/` and the original brand files in
> `/assets/` out of the repository.

## 2. First time: turn on GitHub Pages

Tell GitHub to publish using our workflow (the "GitHub Actions" source):

```bash
gh api -X POST "repos/{owner}/painted-sage/pages" -f build_type=workflow
```

Or do it in the browser: the repository → **Settings** → **Pages** → under
**Build and deployment**, set **Source** to **GitHub Actions**.

Then start the first deploy. Either push any commit, or go to the **Actions**
tab → **Deploy to GitHub Pages** → **Run workflow**.

After a minute or two the site is live at:

```
https://<your-github-username>.github.io/painted-sage/
```

## 3. Everyday: publishing changes

Every push to the `main` branch automatically rebuilds and republishes the site.

```bash
npm run build            # make sure it builds
git add .
git commit -m "Describe the change, e.g. Add Duke's testimonial"
git push
```

Or just ask Claude: **"publish my changes."**

Watch progress in the repository's **Actions** tab. A green check means it's
live, usually within 1–3 minutes. If the build fails, nothing changes on the
live site, and the old version stays up.

---

## 4. Using a custom domain from Namecheap

The site's domain is **`paintedsageanimalwellness.com`** (registered on Namecheap).

You'll end up with:

- `paintedsageanimalwellness.com` → the site
- `www.paintedsageanimalwellness.com` → redirects to the same site
- HTTPS (the padlock) for free, handled by GitHub

### Step 4.1: Verify the domain with GitHub (recommended)

This proves you own the domain, so nobody else can ever point it at their own
GitHub site.

1. On GitHub, click your profile picture → **Settings** → **Pages**
   (your *account* settings, not the repository's).
2. Click **Add a domain**, enter `paintedsageanimalwellness.com` and follow the
   prompt. GitHub shows a **TXT record** with a name like
   `_github-pages-challenge-<username>` and a long value.
3. Add that TXT record in Namecheap (see step 4.3 for where), using the name and
   value GitHub gave you.
4. Back on GitHub, click **Verify**. It can take a while for DNS to update, so
   if it fails, try again later.

### Step 4.2: Tell GitHub Pages about the domain

Do this **before** changing the website records in Namecheap.

1. Go to the `painted-sage` repository → **Settings** → **Pages**.
2. Under **Custom domain**, type `paintedsageanimalwellness.com` (without `www`) and
   click **Save**.

> Because this site deploys through a GitHub Actions workflow, this setting is
> what counts. You do **not** need a `CNAME` file in the code.

### Step 4.3: Add the DNS records in Namecheap

1. Sign in to Namecheap → **Domain List** → **Manage** next to the domain.
2. Open the **Advanced DNS** tab.
3. **Delete the default "parking" records first.** New Namecheap domains usually
   come with a `CNAME` for `www` pointing to `parkingpage.namecheap.com` and/or
   a **URL Redirect Record** for `@`. Leftover records like these are the most
   common reason the setup fails.
   - **Don't delete** email-related records (MX, or TXT records for SPF/DKIM)
     if you set up email on this domain. Only remove parking/redirect records.
4. Click **Add New Record** and add these:

   | Type        | Host | Value                              |
   | ----------- | ---- | ---------------------------------- |
   | A Record    | `@`  | `185.199.108.153`                  |
   | A Record    | `@`  | `185.199.109.153`                  |
   | A Record    | `@`  | `185.199.110.153`                  |
   | A Record    | `@`  | `185.199.111.153`                  |
   | CNAME Record| `www`| `<your-github-username>.github.io` |

   Optional, for IPv6 (recommended):

   | Type          | Host | Value                  |
   | ------------- | ---- | ---------------------- |
   | AAAA Record   | `@`  | `2606:50c0:8000::153`  |
   | AAAA Record   | `@`  | `2606:50c0:8001::153`  |
   | AAAA Record   | `@`  | `2606:50c0:8002::153`  |
   | AAAA Record   | `@`  | `2606:50c0:8003::153`  |

   Leave TTL on **Automatic**. Note that the `www` record points to
   `<username>.github.io` only, without `/painted-sage`.

5. Click **Save All Changes** (the green check mark).

> The domain must be using Namecheap's own DNS. On the **Domain** tab, under
> **Nameservers**, it should say **Namecheap BasicDNS** (the default). If it
> says Custom DNS, the records belong wherever those nameservers point instead.

### Step 4.4: Wait, then turn on HTTPS

- DNS changes usually show up within an hour but can take up to 24 hours.
- Back in the repository → **Settings** → **Pages**, GitHub shows a "DNS check"
  status. When it succeeds, GitHub sets up the HTTPS certificate. That can
  take up to an hour or so more.
- Once the **Enforce HTTPS** checkbox becomes clickable, **check it**.

Then visit both `https://paintedsageanimalwellness.com` and
`https://www.paintedsageanimalwellness.com`. Both should show the site with a padlock.

### Step 4.5: Check the records yourself (optional)

```bash
dig +noall +answer paintedsageanimalwellness.com
dig +noall +answer www.paintedsageanimalwellness.com
```

The first should list the four `185.199.x.153` addresses. The second should show
a CNAME to `<username>.github.io`.

### After the domain is live

- Nothing in the code needs to change. `vite.config.ts` uses `base: './'`, so
  the build works on both the github.io address and the custom domain.
- The old `https://<username>.github.io/painted-sage/` address redirects to the
  new domain automatically.
- Update the site address anywhere it's listed: Google Business Profile,
  Facebook, Instagram bio, business cards.

---

## 5. Troubleshooting

| Problem | What to check |
| --- | --- |
| Actions run fails at `npm ci` | `package-lock.json` must be committed. Run `npm install`, commit, push. |
| Site shows a 404 right after setup | Pages **Source** must be **GitHub Actions** (step 2). Check that the workflow ran in the **Actions** tab. |
| Page loads but has no styling or images | Make sure `base: './'` is still in `vite.config.ts`. |
| Namecheap parking page still shows | Delete the leftover parking `CNAME`/URL Redirect records (step 4.3). Wait for DNS to update. |
| "DNS check unsuccessful" in Pages settings | Recheck the four A records and the `www` CNAME. Make sure there are no extra A/CNAME records for `@` or `www`. Wait longer, since it can take up to 24 hours. |
| **Enforce HTTPS** is greyed out | The certificate isn't ready yet. Wait up to an hour after the DNS check passes. If it's stuck, remove the custom domain in Pages settings, save, then add it again. |

Official references:

- GitHub: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- Namecheap: [How do I link my domain to GitHub Pages](https://www.namecheap.com/support/knowledgebase/article.aspx/9645/2208/how-do-i-link-my-domain-to-github-pages/)
