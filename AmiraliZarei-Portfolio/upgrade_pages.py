from pathlib import Path
from bs4 import BeautifulSoup

root = Path(__file__).parent / 'public'
pages = [
    root/'projects/python-cs50.html',
    root/'projects/elements-of-ai.html',
    root/'essays/circuits-to-systems.html',
    root/'essays/ai-systems-intersection.html',
]

for path in pages:
    html = path.read_text(encoding='utf-8')
    soup = BeautifulSoup(html, 'html.parser')
    head = soup.head
    # Remove legacy remote font loading and old embedded navy/cyan styles.
    for tag in list(head.find_all('link')):
        href = tag.get('href','')
        if 'fonts.googleapis.com' in href or 'fonts.gstatic.com' in href:
            tag.decompose()
    for tag in list(head.find_all('style')):
        tag.decompose()
    css = soup.new_tag('link', rel='stylesheet', href='../brand-pages.css')
    head.append(css)
    # Add a restrained page descriptor for browser metadata.
    theme = soup.new_tag('meta', attrs={'name':'theme-color','content':'#0B0B0D'})
    head.append(theme)

    # Replace the legacy navigation with the shared AZ brand header.
    old_nav = soup.body.find('nav')
    if old_nav:
        old_nav.decompose()
    progress = soup.new_tag('div', attrs={'class':'top-progress','aria-hidden':'true'})
    nav = BeautifulSoup('''
    <nav class="site-nav" aria-label="Main navigation">
      <div class="site-nav-inner">
        <a class="brand-lockup" href="../index.html" aria-label="Amirali Zarei — homepage">
          <img src="../favicon.svg" alt="" width="36" height="36">
          <span><span class="brand-name">Amirali Zarei</span><span class="brand-caption">Personal portfolio</span></span>
        </a>
        <a class="nav-back" href="../index.html#projects"><span class="arrow" aria-hidden="true">↖</span><span>Back to portfolio</span></a>
      </div>
    </nav>
    ''', 'html.parser').nav
    soup.body.insert(0, progress)
    soup.body.insert(1, nav)

    # Give the existing page content the shared responsive shell without changing its text.
    main = soup.body.find(['main','article'])
    if main:
        classes = list(main.get('class', []))
        if 'page-shell' not in classes:
            classes.append('page-shell')
        main['class'] = classes
        # Mark meaningful blocks for subtle, progressive entrance motion.
        for selector in ['h2', '.cert-frame', '.cert-meta', '.chapter', '.article-body > p', '.article-body > ul', '.formula-block', '.takeaway']:
            for node in main.select(selector):
                if 'data-reveal' not in node.attrs:
                    node['data-reveal'] = 'true'

    # Keep the canonical destinations but make the back link context-aware.
    nav_back = soup.select_one('.nav-back')
    if nav_back:
        if '/essays/' in str(path):
            nav_back['href'] = '../index.html#writing'
            nav_back.select_one('span:last-child').string = 'Back to writing'
        else:
            nav_back['href'] = '../index.html#projects'
            nav_back.select_one('span:last-child').string = 'Back to projects'

    footer = BeautifulSoup('''
    <footer class="site-footer">
      <span>© <span class="current-year">2026</span> Amirali Zarei</span>
      <a href="../index.html">AZ — Return to homepage ↗</a>
    </footer>
    <script>
      (() => {
        const bar = document.querySelector('.top-progress');
        const updateProgress = () => {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const ratio = max > 0 ? window.scrollY / max : 0;
          if (bar) bar.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
        };
        updateProgress();
        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', updateProgress);
        document.querySelectorAll('.current-year').forEach(el => el.textContent = new Date().getFullYear());
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const targets = document.querySelectorAll('[data-reveal]');
        if (!reduce && 'IntersectionObserver' in window) {
          targets.forEach(el => el.classList.add('will-reveal'));
          const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
              }
            });
          }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
          targets.forEach(el => observer.observe(el));
        }
      })();
    </script>
    ''', 'html.parser')
    soup.body.append(footer.footer)
    soup.body.append(footer.script)

    # Make the logo image use the monochrome light mark as authored by favicon.svg.
    path.write_text('<!DOCTYPE html>\n' + str(soup.html), encoding='utf-8')
    print('Updated', path.relative_to(root))
