(() => {
  const now = new Date();
  if (now < new Date(2027, 0, 1) || now >= new Date(2027, 0, 4)) return;

  const style = document.createElement('style');
  style.textContent = `
    .ny27-backdrop { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; overflow-y: auto; padding: 24px; background: rgba(15, 23, 42, .48); backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px); opacity: 0; animation: ny27-fade-in .75s ease forwards; }
    .ny27-card { position: relative; width: min(500px, 100%); max-height: calc(100dvh - 48px); overflow-y: auto; padding: clamp(28px, 5vw, 40px) clamp(20px, 5vw, 34px) 26px; border: 1px solid #e5dff0; border-radius: 18px; color: #3c3650; text-align: center; background: rgba(251,248,255,.94); box-shadow: 0 22px 65px rgba(46,35,74,.2); transform: translateY(18px) scale(.985); opacity: 0; animation: ny27-pop-in .8s cubic-bezier(.2,.7,.2,1) forwards; font-family: Futura, "Century Gothic", "Trebuchet MS", Arial, sans-serif; }
    .ny27-card::before { content: none; }
    .ny27-content { position: relative; z-index: 1; }
    .ny27-tag { display: inline-block; color: #81739f; font: 600 11px/1.3 Futura, "Century Gothic", "Trebuchet MS", Arial, sans-serif; letter-spacing: .1em; text-transform: uppercase; }
    .ny27-year { margin: 20px 0 12px; color: #5c5278; font: 900 clamp(64px,15vw,100px)/.95 Futura, "Century Gothic", "Trebuchet MS", Arial, sans-serif; letter-spacing: -.07em; }
    .ny27-subtitle { margin: 0 auto 25px; max-width: 360px; color: #716b7d; font: 400 clamp(15px,2.5vw,17px)/1.55 Futura, "Century Gothic", "Trebuchet MS", Arial, sans-serif; }
    .ny27-actions { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: stretch; gap: 9px; }
    .ny27-button { min-height: 44px; border: 1px solid #d9d1e7; border-radius: 9px; padding: 9px 10px; color: #514963; background: #fff; font: 600 12px/1.25 Futura, "Century Gothic", "Trebuchet MS", Arial, sans-serif; cursor: pointer; transition: background .16s ease, border-color .16s ease; }
    .ny27-button:hover { border-color: #c5b9da; background: #f5f0fb; }
    .ny27-primary { border-color: #bdaedc; color: #44385f; background: #e7def5; }
    .ny27-primary:hover { border-color: #ad9bce; background: #ddd1ef; }
    .ny27-form { display: none; max-width: 390px; margin: 19px auto 0; text-align: left; }
    .ny27-form.ny27-open { display: block; animation: ny27-fade-in .2s ease both; }
    .ny27-label { display: block; margin: 0 0 7px; color: #514963; font: 600 12px/1.4 Futura, "Century Gothic", "Trebuchet MS", Arial, sans-serif; }
    .ny27-row { display: flex; gap: 8px; }
    .ny27-input { width: 100%; min-width: 0; min-height: 44px; border: 1px solid #d9d1e7; border-radius: 9px; padding: 0 11px; color: #443d50; background: #fff; font: 14px Futura, "Century Gothic", "Trebuchet MS", Arial, sans-serif; }
    .ny27-input::placeholder { color: #9992a5; }
    .ny27-output { min-height: 18px; margin: 8px 2px 0; color: #716b7d; font: 12px/1.5 Futura, "Century Gothic", "Trebuchet MS", Arial, sans-serif; }
    .ny27-preview { display: none; width: min(150px, 42vw); max-height: 190px; object-fit: contain; margin: 14px auto 0; border: 1px solid #e5dff0; border-radius: 8px; }
    .ny27-exit { margin-top: 0; }
    @media (max-width: 420px) {
      .ny27-backdrop { padding: 14px; }
      .ny27-card { max-height: calc(100dvh - 28px); padding: 26px 17px 20px; }
      .ny27-actions { grid-template-columns: 1fr; gap: 8px; }
      .ny27-button { min-height: 42px; }
      .ny27-row { flex-direction: column; }
    }
    .ny27-spark { position: fixed; z-index: 2; width: 4px; height: 4px; border-radius: 50%; pointer-events: none; animation: ny27-burst 1s ease-out forwards; box-shadow: 0 0 8px currentColor; }
    .ny27-closing { pointer-events: none; animation: ny27-fade-out .35s ease forwards; }
    .ny27-closing .ny27-card { animation: ny27-pop-out .35s ease forwards; }
    @keyframes ny27-fade-in { to { opacity: 1; } }
    @keyframes ny27-pop-in { to { opacity: 1; transform: translateY(0) scale(1); } }
    @keyframes ny27-fade-out { to { opacity: 0; } }
    @keyframes ny27-pop-out { to { opacity: 0; transform: translateY(10px) scale(.97); } }
    @keyframes ny27-burst { from { transform: translate(0,0) scale(1); opacity: 1; } to { transform: translate(var(--x),var(--y)) scale(.2); opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { .ny27-backdrop,.ny27-card,.ny27-form,.ny27-spark { animation-duration: .01ms !important; } }
  `;
  document.head.append(style);

  const backdrop = document.createElement('div');
  backdrop.className = 'ny27-backdrop';
  backdrop.setAttribute('role', 'presentation');
  backdrop.innerHTML = `
    <section class="ny27-card" role="dialog" aria-modal="true" aria-labelledby="ny27-title" aria-describedby="ny27-description">
      <div class="ny27-content">
        <div class="ny27-tag">Happy New Year</div>
        <h2 class="ny27-year" id="ny27-title">2027</h2>
        <p class="ny27-subtitle" id="ny27-description">Here’s to brighter days and beautiful new beginnings.</p>
        <div class="ny27-actions">
          <button class="ny27-button" type="button" data-ny27="exit">Exit celebration</button>
          <button class="ny27-button ny27-primary" type="button" data-ny27="fireworks">✦ &nbsp;Play fireworks</button>
          <button class="ny27-button" type="button" data-ny27="share-toggle">♡ &nbsp;Share a wish</button>
        </div>
        <form class="ny27-form" data-ny27="form">
          <label class="ny27-label" for="ny27-name">Add your name to the greeting</label>
          <div class="ny27-row"><input class="ny27-input" id="ny27-name" maxlength="40" placeholder="Your name" autocomplete="name"><button class="ny27-button ny27-primary" type="submit">Create &amp; share</button></div>
          <img class="ny27-preview" data-ny27="preview" alt="Your personalized New Year greeting preview">
        </form>
      </div>
    </section>`;

  const close = () => {
    backdrop.classList.add('ny27-closing');
    window.setTimeout(() => { backdrop.remove(); style.remove(); }, 380);
  };
  const fireworks = () => {
    const colors = ['#ffe082', '#ff9fd3', '#9ddcff', '#c6a8ff', '#fff4d1'];
    for (let burst = 0; burst < 4; burst += 1) {
      const x = window.innerWidth * (.2 + Math.random() * .6);
      const y = window.innerHeight * (.2 + Math.random() * .45);
      for (let i = 0; i < 28; i += 1) {
        const dot = document.createElement('i');
        const angle = Math.PI * 2 * i / 28;
        const distance = 40 + Math.random() * 85;
        dot.className = 'ny27-spark';
        dot.style.left = `${x}px`;
        dot.style.top = `${y}px`;
        dot.style.color = colors[Math.floor(Math.random() * colors.length)];
        dot.style.background = 'currentColor';
        dot.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
        dot.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
        dot.style.animationDelay = `${burst * 140}ms`;
        backdrop.append(dot);
        window.setTimeout(() => dot.remove(), 1300 + burst * 140);
      }
    }
  };

  const form = backdrop.querySelector('[data-ny27="form"]');
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) close();
    if (event.target.closest('[data-ny27="exit"]')) close();
    if (event.target.closest('[data-ny27="fireworks"]')) fireworks();
    if (event.target.closest('[data-ny27="share-toggle"]')) {
      form.classList.toggle('ny27-open');
      if (form.classList.contains('ny27-open')) backdrop.querySelector('#ny27-name').focus();
    }
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = backdrop.querySelector('#ny27-name').value.trim() || 'A friend';
    const websiteUrl = 'https://www.arihantmedicalclinic.online/';
    const image = new Image();
    image.src = '/new-year-2027-share.png';
    try {
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext('2d');
      context.drawImage(image, 0, 0);
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.font = `600 ${Math.round(canvas.height * .026)}px Futura, "Century Gothic", Arial, sans-serif`;
      context.fillStyle = '#fff';
      context.shadowColor = 'rgba(75, 45, 15, .55)';
      context.shadowBlur = 5;
      context.fillText(`By: ${name}`, canvas.width / 2, canvas.height * .895, canvas.width * .72);
      context.shadowBlur = 3;
      context.font = `600 ${Math.round(canvas.height * .016)}px Futura, "Century Gothic", Arial, sans-serif`;
      context.fillText('Create your own Greeting | Book an Appointment Now.', canvas.width / 2, canvas.height * .928, canvas.width * .84);
      context.font = `500 ${Math.round(canvas.height * .013)}px Futura, "Century Gothic", Arial, sans-serif`;
      context.fillText(websiteUrl, canvas.width / 2, canvas.height * .953, canvas.width * .86);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Could not create greeting image.');
      const file = new File([blob], 'arihant-new-year-2027.png', { type: 'image/png' });
      const preview = backdrop.querySelector('[data-ny27="preview"]');
      if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
      preview.dataset.objectUrl = URL.createObjectURL(blob);
      preview.src = preview.dataset.objectUrl;
      preview.style.display = 'block';
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ title: 'Happy New Year 2027 | Arihant Medical Clinic', files: [file] });
      } else {
        const download = document.createElement('a');
        download.href = preview.dataset.objectUrl;
        download.download = file.name;
        download.textContent = 'Download personalized greeting';
        download.style.cssText = 'display:block;margin-top:8px;color:#655783;text-align:center;font:600 12px Futura,Arial,sans-serif';
        if (!form.querySelector('[data-ny27="download"]')) { download.dataset.ny27 = 'download'; form.append(download); }
      }
    } catch (error) {
      if (error.name !== 'AbortError') console.warn('Could not create or share greeting image.', error);
    }
  });
  document.addEventListener('keydown', function onKeyDown(event) {
    if (event.key === 'Escape' && backdrop.isConnected) {
      close();
      document.removeEventListener('keydown', onKeyDown);
    }
  });

  const show = () => {
    if (!document.body.contains(backdrop)) {
      window.setTimeout(() => {
        if (!document.body.contains(backdrop)) document.body.append(backdrop);
        fireworks();
        const automaticFireworks = window.setInterval(fireworks, 1100);
        window.setTimeout(() => window.clearInterval(automaticFireworks), 6200);
      }, 500);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show, { once: true });
  else show();
})();
