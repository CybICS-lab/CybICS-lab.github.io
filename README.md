# CybICS website

Source of [cybics-lab.github.io](https://cybics-lab.github.io/), the project page of
[CybICS](https://github.com/CybICS-lab/CybICS), the open-source ICS security training platform.

The site is built with Jekyll and the
[neumorphism](https://github.com/longpdo/neumorphism) remote theme. Every push to `main`
deploys it through `.github/workflows/pages.yml`; pull requests only build it.

## Local preview

```bash
bundle install
bundle exec jekyll serve
```

Then open http://127.0.0.1:4000/.

`CybICS/index.html` redirects the old address `cybics-lab.github.io/CybICS/`, where the site
lived while it was built from the `webdev` branch of the CybICS repository. That branch
still holds the history of the site up to the move.
