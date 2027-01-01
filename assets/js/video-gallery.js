// HOTPING 영상 갤러리
// 영상 추가: VIDEOS 맨 위에 한 줄을 넣으면 가장 최신 영상으로 표시됩니다.
(function () {
    const CATEGORIES = ['여행 코디', '주간 데일리룩', '키워드 추천템', '코디 추천'];

    // [유튜브 ID, 카테고리 번호, 제목, 길이] - 최신순
    const VIDEOS = [
        ['6YIJQezUhhM', 1, 'EP.2 88사이즈의 패딩 코디', '4:17'],
        ['4LXrkeVMdxY', 1, 'EP.1 88사이즈의 겨울 레이어드', '3:19'],
        ['i0zsLBZMagc', 2, '체형 커버 연말룩 추천', '4:10'],
        ['Xo7OCTkSVZU', 2, '겨울 필수 기모 팬츠 5종', '4:45'],
        ['l_0tOrQPUvM', 2, '한파 대비 겨울 아우터 10', '8:16'],
        ['hP4VRAjLArc', 2, '하체 커버 롱스커트 모음', '6:04'],
        ['9TAw-z6RH5o', 3, '연예인 스타일 가성비 겨울 코디', '6:19'],
        ['lHSHKBwsR0Y', 2, '나만 알고 싶은 니트 7종', '7:19'],
        ['WnGK-x5ofOA', 0, '실패 없는 삿포로 여행 코디', '6:13'],
        ['mEIuz-Pw1Bc', 3, '직장인 현실 일주일 가을룩', '6:55'],
        ['IgssyRb0vXo', 2, '매년 꺼내 입는 가을 아우터 6', '9:05'],
        ['kbpEyyZeoQU', 3, '가을 하객룩 7가지', '9:22'],
        ['O9asAHuhp74', 2, '66-77 사이즈 인생 바지', '7:19'],
        ['caRivggnKGY', 2, '잠옷만큼 편한 여름 하의', '6:16'],
        ['1CMATin7las', 2, '플러스사이즈 인기 신상 15벌', '9:07'],
        ['4amUeh25pjk', 2, '여름 신상 상의 15벌', '8:01'],
        ['LhWxfrvo05g', 2, '출근부터 데이트까지 반팔 셔츠', '12:59'],
        ['PMh4qy3VV7w', 0, '인생샷 건지는 여름 휴가룩', '9:28'],
        ['D5bugd7_Jhs', 2, '돌려 입기 좋은 여름 원피스', '12:29'],
        ['cQFs-VRRvT8', 3, '장마에도 예쁜 코디 7종', '12:38'],
        ['tfcGrH8c_SY', 2, '77사이즈 여름 블라우스', '12:48'],
        ['dUjffj4tnw4', 2, '여름 필수 살안타템 7가지', '10:01']
    ].map(([id, category, title, time]) => ({ id, category, title, time }));

    const opener = document.querySelector('.hotpingvideo');
    const dialog = document.querySelector('#video-gallery');
    if (!opener || !dialog) return;

    const body = dialog.querySelector('.vg-body');
    const tabs = dialog.querySelector('.vg-tabs');
    const grid = dialog.querySelector('.vg-grid');
    const stage = dialog.querySelector('.vg-stage');
    const screen = dialog.querySelector('.vg-screen');
    const nowCategory = dialog.querySelector('.vg-now-category');
    const nowTitle = dialog.querySelector('.vg-now-title');
    const prev = dialog.querySelector('.vg-prev');
    const next = dialog.querySelector('.vg-next');

    let filter = -1; // -1: 전체
    let current = null;

    const visible = () => VIDEOS.filter(v => filter < 0 || v.category === filter);

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function drawTabs() {
        ['ALL', ...CATEGORIES].forEach((name, i) => {
            const index = i - 1;
            const count = index < 0 ? VIDEOS.length : VIDEOS.filter(v => v.category === index).length;
            const tab = el('button', 'vg-tab', name);
            tab.type = 'button';
            tab.append(el('sup', '', String(count)));
            tab.addEventListener('click', () => {
                filter = index;
                drawGrid();
            });
            tabs.append(tab);
        });
    }

    function drawGrid() {
        [...tabs.children].forEach((tab, i) => tab.setAttribute('aria-pressed', String(i - 1 === filter)));
        grid.replaceChildren(...visible().map((video, i) => {
            const card = el('button', 'vg-card');
            card.type = 'button';
            card.dataset.id = video.id;
            card.style.setProperty('--i', Math.min(i, 11));

            const thumb = el('span', 'vg-thumb');
            const img = el('img');
            img.alt = '';
            img.loading = 'lazy';
            img.src = `https://i.ytimg.com/vi/${video.id}/sddefault.jpg`;
            img.addEventListener('error', () => {
                img.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
            }, { once: true });
            thumb.append(img);

            const meta = el('span', 'vg-meta', CATEGORIES[video.category]);
            if (video.time) meta.append(el('span', '', video.time));

            card.append(thumb, meta, el('span', 'vg-title', video.title));
            card.addEventListener('click', () => play(video));
            return card;
        }));
        mark();
    }

    function mark() {
        grid.querySelectorAll('.vg-card').forEach(card => {
            if (current && card.dataset.id === current.id) card.setAttribute('aria-current', 'true');
            else card.removeAttribute('aria-current');
        });
        const list = visible();
        const at = list.indexOf(current);
        prev.disabled = at === 0;
        next.disabled = at === list.length - 1;
    }

    function play(video) {
        current = video;
        const frame = el('iframe');
        frame.src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`;
        frame.title = video.title;
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen = true;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        screen.replaceChildren(frame);
        nowCategory.textContent = CATEGORIES[video.category];
        nowTitle.textContent = video.title;
        stage.hidden = false;
        mark();
        body.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function step(amount) {
        const list = visible();
        const at = list.indexOf(current);
        const video = at < 0 ? list[0] : list[at + amount];
        if (video) play(video);
    }

    opener.addEventListener('click', e => {
        e.preventDefault();
        filter = -1;
        drawGrid();
        dialog.showModal();
        body.scrollTop = 0;
        document.documentElement.classList.add('vg-open');
    });

    dialog.querySelector('.vg-close').addEventListener('click', () => dialog.close());
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));

    // 닫으면 영상도 함께 멈춤
    dialog.addEventListener('close', () => {
        screen.replaceChildren();
        stage.hidden = true;
        current = null;
        document.documentElement.classList.remove('vg-open');
    });

    drawTabs();
})();
