// HOTPING 영상 갤러리
// 영상 추가: VIDEOS 맨 위에 한 줄을 넣으면 가장 최신 영상으로 표시됩니다.
(function () {
    const CATEGORIES = ['키워드 추천템', '코디 추천', '여행 코디', '주간 데일리룩', '기타'];

    // 조회수와 댓글 수를 확인한 날짜 (숫자를 고치면 함께 수정)
    const STATS_DATE = '2027. 1. 1';

    // [유튜브 ID, 카테고리 번호, 제목, 길이, 조회수, 댓글 수] - 최신순
    const VIDEOS = [
        ['gJvVJ494vwI', 2, "(업로드 예정) 삿포로 3박 4일 코디 추천", ''],
        ['t6HlfHiwKPg', 3, "(업로드 예정) EP.4 66사이즈의 아쿠아 컬러 코디", ''],
        ['JixqCiTOFKs', 1, "[🎁이벤트있음!] #66사이즈 날씬핏 겨울 숏팬츠🔥무보정으로 보여드림⭐코트 속에 이렇게만 입어줘🔥통통녀 겨울코디ㅣ겨울 코디 추천 ☃️❄️", '6:09', 206, 34],
        ['6YIJQezUhhM', 3, "[주간데일리룩] ep2🎄패딩 입으면 부해보이는 사람🙋🏻‍♀️이 영상 주목🔥통통녀 패딩 코디 4가지.zip ❄️깔끔 출근룩부터 데이트룩까지💗", '4:17', 608, 0],
        ['4LXrkeVMdxY', 3, "[주간데일리룩] ep1❄️이번주 뭐 입지.. 88사이즈 통통녀 일주일 코디 딱 정해드림🔥 체형커버 출근룩 데이트룩까지 🎄", '3:19', 7600, 1],
        ['i0zsLBZMagc', 0, "[🎁이벤트있음!!] 통통녀 연말룩 고민고민 하지마(세요)🎄ㅣ원피스ㅣ투피스ㅣ셋업ㅣ빅사이즈ㅣ통통녀코디 ❄️", '4:10', 8400, 753],
        ['Xo7OCTkSVZU', 0, "[🎁이벤트있음!!] 통통녀🧸 레전드로 편하고 따뜻한..🔥갓성비 팬츠 5가지 l 출근룩ㅣ데일리룩ㅣ겨울필수템ㅣ기모템 👖 #hotping", '4:45', 9300, 82],
        ['l_0tOrQPUvM', 0, "[🎁이벤트있음!!] 뽕뽑는 겨울 아우터 10가지🔥ㅣ출근룩부터 하객룩까지 활용도 높은 갓성비 아이템만 보여드릴게요✨#hotping", '8:16', 4100, 42],
        ['hP4VRAjLArc', 0, "[🎁이벤트있음!!] 입자마자 -5kg 실패없는 통통녀 스커트 모음🔥l 롱스커트ㅣ통통녀코디ㅣ하체커버ㅣ빅사이즈스커트", '6:04', 8800, 48],
        ['9TAw-z6RH5o', 1, "[🎁이벤트있음!!] 2만원대 연예인 가성비 손민수🔥핀터 st 겨울 코디 모음", '6:19', 7800, 36],
        ['lHSHKBwsR0Y', 0, "[🎁이벤트있음!!] 통통녀주목⭐여리핏 니트 7가지🐿️🩷가을부터 겨울까지ㅣ빅사이즈 데이트룩, 데일리룩, 하객룩 #hotping", '7:19', 8500, 37],
        ['BYHLZ2XQxaM', 4, "지그재그 성수 팝업 갔다옴🩷핑크 후드 입고 헤어롤 나눠주기..(?) #hotping", '3:21', 588, 9],
        ['WnGK-x5ofOA', 2, "[🎁이벤트있음!!] 통통녀 삿포로 여행코디 입어봤어요⋆˚꩜｡🩷l 플러스사이즈코디 ㅣ 여행코디 ㅣ 초겨울까지입는 코디모음 🤎", '6:13', 9400, 47],
        ['mEIuz-Pw1Bc', 1, "[🎁이벤트있음!!!] 가을가을🍂 센스있는 일주일 출근룩🤎주말데이트룩까지! #hotping", '6:55', 4200, 28],
        ['IgssyRb0vXo', 0, "[🎁이벤트있음!!] 요즘 날씨에 딱 ! 찐갓성비 가을 아우터 6가지 🍂 야상부터 레더자켓, 워크자켓, 블루종까쥐.. 🔥 데일리룩ㅣ출근룩ㅣ하객룩", '9:05', 4300, 70],
        ['kbpEyyZeoQU', 1, "[🎁이벤트있음!!] 살 빠졌냐 소리 듣는 하객룩 모아왔어요..🤎가을 하객룩 고민 이 영상으로 끝!", '9:22', 6000, 44],
        ['O9asAHuhp74', 0, "[🎁이벤트있음!!] 통통녀 -5kg만들어주는 인생 바지♥️ 다 가져왔슨..👖#hotping", '7:19', 6400, 39],
        ['iBzFTjhNd1c', 4, "[🎁이벤트있음!!] 가을 립 뭐살지 고민이라면..? 🍂 코덕이 말아주는 립제품 전색상 리뷰♥️ #럽럽 #hotping", '4:50', 1100, 201],
        ['A8ufunGZMMU', 4, "[🎁이벤트있음!!] 2배 더 예뻐지는 머리손질법♥️피팅모델이 알려주는 셀프 스타일링 꿀팁 #hotping", '9:02', 779, 160],
        ['caRivggnKGY', 0, "[🎁이벤트있음!!] 후들후들 편한 하의 찾으신 분? 44-110까지! 핏보장 편한 아이템 다 가져왔어요♥️ #hotping", '6:16', 7000, 243],
        ['1CMATin7las', 0, "[🎁이벤트있음] 플러스사이즈 인기 신상 다 입어봤어요!! 보정❌없는 리얼핏🍀 #hotping", '9:07', 4500, 27],
        ['4amUeh25pjk', 0, "[🎁이벤트있음!!] 여름 코디걱정 끝내기🔥 하객룩, 출근룩 뽕뽑을 15가지 아이템 다 입어봤어요♥️어울리는 코디 조합까지..★ #hotping", '8:01', 5100, 37],
        ['48NqbfC8lTg', 4, "[📢이벤트있음] 신세계백화점 핫핑 매장 같이 구경해요👀 (코디 조합 추천💗) #hotping #신세계센텀시티", '13:28', 814, 44],
        ['LhWxfrvo05g', 0, "[📢이벤트있음!!] 하객룩부터 출근룩까지🌟여름 셔츠 7가지 소개할게요🩷 #hotping #셔츠", '12:59', 390, 34],
        ['PMh4qy3VV7w', 2, "[🎁이벤트있음!!] 77사이즈 주목⭐ 인생샷 건지는 여름 휴가코디 6가지 ✈️ #hotping", '9:28', 4700, 25],
        ['D5bugd7_Jhs', 0, "[🎁이벤트있음!!] 하객룩, 출근룩, 데이트룩 한방에 해결🔥요청 많았던 원피스 코디 제출합니다..★", '12:29', 436, 27],
        ['cQFs-VRRvT8', 1, "[🎁이벤트있음!!] 비가 기다려지는..☔ 센스있는 장마코디 7가지 모아왔.zip💜", '12:38', 4700, 25],
        ['tfcGrH8c_SY', 0, "[🎁이벤트있음] 77사이즈 추천⭐여름 블라우스 인기템 모음⭐리얼 리뷰도 같이 봐요 !!🔎 #hotping #룩북", '12:48', 5200, 56],
        ['dUjffj4tnw4', 0, "[🎁이벤트있음] 여름 필수템 7가지🔥에어컨템, 살안타템 찾으셨나요? 잘 오셨습니다..⭐#hotping", '10:01', 555, 35]
    ].map(([id, category, title, time, views = -1, comments = -1]) => ({ id, category, title, time, views, comments }));

    const SORTS = [['최신순', ''], ['댓글 많은 순', 'comments'], ['조회수 순', 'views']];

    const opener = document.querySelector('.hotpingvideo');
    const dialog = document.querySelector('#video-gallery');
    if (!opener || !dialog) return;

    const body = dialog.querySelector('.vg-body');
    const tabs = dialog.querySelector('.vg-tabs');
    const sorts = dialog.querySelector('.vg-sorts');
    const grid = dialog.querySelector('.vg-grid');
    const stage = dialog.querySelector('.vg-stage');
    const screen = dialog.querySelector('.vg-screen');
    const nowCategory = dialog.querySelector('.vg-now-category');
    const nowTitle = dialog.querySelector('.vg-now-title');
    const prev = dialog.querySelector('.vg-prev');
    const next = dialog.querySelector('.vg-next');

    let filter = -1; // -1: 전체
    let sort = ''; // '': 최신순
    let current = null;

    const visible = () => {
        const list = VIDEOS.filter(v => filter < 0 || v.category === filter);
        return sort ? list.sort((a, b) => b[sort] - a[sort]) : list;
    };

    // 8400 -> 8.4천
    const short = n => n < 1000 ? String(n) : `${+(n / 1000).toFixed(1)}천`;

    const ICONS = {
        views: 'M1 8s2.5-4.5 7-4.5S15 8 15 8s-2.5 4.5-7 4.5S1 8 1 8Zm7 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
        comments: 'M2 3h12v8.5H7.5L4.5 14v-2.5H2Z'
    };

    function stat(type, label, n) {
        const node = el('span', 'vg-stat');
        node.innerHTML = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[type]}"/></svg>`;
        node.append(el('span', 'vg-sr', label), short(n));
        return node;
    }

    // 목록에서는 [이벤트있음] 말머리를 빼고 보여줌
    const shortTitle = title => title.replace(/^\[[^\]]*이벤트[^\]]*\]\s*/, '');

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
                tabs.scrollTo({ left: tab.offsetLeft - 20, behavior: 'smooth' });
                body.scrollTo({ top: stage.hidden ? 0 : grid.offsetTop - 50 });
            });
            tabs.append(tab);
        });
    }

    function drawSorts() {
        SORTS.forEach(([name, key]) => {
            const button = el('button', 'vg-sort', name);
            button.type = 'button';
            button.dataset.key = key;
            button.addEventListener('click', () => {
                sort = key;
                drawGrid();
            });
            sorts.append(button);
        });
        dialog.querySelector('.vg-date').textContent = `조회수·댓글 ${STATS_DATE} 기준`;
    }

    function drawGrid() {
        [...sorts.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === sort)));
        [...tabs.children].forEach((tab, i) => tab.setAttribute('aria-pressed', String(i - 1 === filter)));
        grid.replaceChildren(...visible().map((video, i) => {
            const card = el('button', 'vg-card');
            card.type = 'button';
            card.title = video.title;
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
            if (video.views >= 0) {
                const stats = el('span', 'vg-stats');
                stats.append(stat('views', '조회수 ', video.views), stat('comments', '댓글 ', video.comments));
                thumb.append(stats);
            }

            const meta = el('span', 'vg-meta', CATEGORIES[video.category]);
            if (video.time) meta.append(el('span', '', video.time));

            card.append(thumb, meta, el('span', 'vg-title', shortTitle(video.title)));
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
        nowTitle.title = video.title;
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
        sort = '';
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
    drawSorts();
})();
