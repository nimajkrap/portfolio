// 경성대학교 홍보팀 릴스 갤러리
(function () {
    const STATS_DATE = '2026. 4. 6';

    // [영상 파일, 썸네일, 제목, 조회수] - 조회수 순
    const SHORTS = [
        ['video26.MP4', 'short26.jpg', "또 한 번 윤부부 Let's Go", '128만'],
        ['video24.mp4', 'short24.jpg', '매끈매끈하다 막차 끓여옴', '109만'],
        ['video23.mp4', 'short23.jpg', "사랑해요 경성대 '도깨비' 패러디", '77만'],
        ['video21.mp4', 'short21.jpg', '난 그냥 네가 별무리에 지원하면 좋겠어', '12.4만'],
        ['video22.mp4', 'short22.jpg', '별무리 28기 대모집, 바로 이 맛 아입니까', '3.1만'],
        ['video25.mp4', 'short25.jpg', 'POV. 금공강 자랑하는 동기에게', '']
    ].map(([file, poster, title, views]) => ({ file, poster: `./assets/img/shorts/${poster}`, title, views }));

    const opener = document.querySelector('.shortsvideo');
    const dialog = document.querySelector('#shorts-gallery');
    if (!opener || !dialog) return;

    const body = dialog.querySelector('.vg-body');
    const grid = dialog.querySelector('.vg-grid');
    const stage = dialog.querySelector('.vg-stage');
    const screen = dialog.querySelector('.vg-screen');
    const nowTitle = dialog.querySelector('.vg-now-title');
    const prev = dialog.querySelector('.vg-prev');
    const next = dialog.querySelector('.vg-next');
    let current = -1;

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function drawGrid() {
        grid.replaceChildren(...SHORTS.map((short, i) => {
            const card = el('button', 'vg-card');
            card.type = 'button';
            card.title = short.title;
            card.style.setProperty('--i', i);

            const thumb = el('span', 'vg-thumb');
            const img = el('img');
            img.src = short.poster;
            img.alt = '';
            thumb.append(img);
            if (short.views) {
                const stats = el('span', 'vg-stats');
                const stat = el('span', 'vg-stat');
                stat.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 8s2.5-4.5 7-4.5S15 8 15 8s-2.5 4.5-7 4.5S1 8 1 8Zm7 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>';
                stat.append(el('span', 'vg-sr', '조회수 '), short.views);
                stats.append(stat);
                thumb.append(stats);
            }

            card.append(thumb, el('span', 'vg-title', short.title));
            card.addEventListener('click', () => play(i));
            return card;
        }));
    }

    function clear() {
        const old = screen.querySelector('video');
        if (old) {
            old.pause();
            old.removeAttribute('src');
            old.load();
        }
        screen.replaceChildren();
    }

    function play(i) {
        clear();
        current = i;
        const short = SHORTS[i];
        const video = el('video');
        video.src = `./assets/video/${short.file}`;
        video.poster = short.poster;
        video.controls = true;
        video.playsInline = true;
        screen.append(video);
        nowTitle.textContent = short.title;
        nowTitle.title = short.title;
        stage.hidden = false;
        video.play().catch(() => {}); // 자동 재생이 막히면 재생 버튼으로 시작

        [...grid.children].forEach((card, n) => {
            if (n === i) card.setAttribute('aria-current', 'true');
            else card.removeAttribute('aria-current');
        });
        prev.disabled = i === 0;
        next.disabled = i === SHORTS.length - 1;
        body.scrollTo({ top: 0, behavior: 'smooth' });
    }

    opener.addEventListener('click', e => {
        e.preventDefault();
        drawGrid();
        dialog.showModal();
        body.scrollTop = 0;
        document.documentElement.classList.add('vg-open');
    });

    dialog.querySelector('.vg-close').addEventListener('click', () => dialog.close());
    prev.addEventListener('click', () => play(current - 1));
    next.addEventListener('click', () => play(current + 1));

    dialog.addEventListener('close', () => {
        clear();
        stage.hidden = true;
        current = -1;
        document.documentElement.classList.remove('vg-open');
    });

    dialog.querySelector('.vg-date').textContent = `조회수 ${STATS_DATE} 기준`;
})();
