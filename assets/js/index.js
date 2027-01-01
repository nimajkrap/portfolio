// Skill: 화면에 들어오면 칸이 채워짐
const skillSection = document.querySelector('#skill');
if (skillSection) {
    new IntersectionObserver(([entry]) => {
        skillSection.classList.toggle('skill-on', entry.isIntersecting);
    }, { threshold: 0.35 }).observe(skillSection);
}


// mobile nav
$(document).ready(function () {
    $('.dropbtn').click(function () {
        $('.menu-nav').fadeToggle(200);
    });

    $('.menu-nav a').click(function () {
        $('.menu-nav').fadeOut(200);
    });

    $(document).click(function (e) {
        if (!$(e.target).closest('.dropdown').length) {
            $('.menu-nav').fadeOut(200);
        }
    });
});


// video popup
$(document).ready(function () {
    $('.project-content .supportersvideo').click(function (e) {
        e.preventDefault();
        $('.video-popup').fadeIn(200);
    });

    $('.close-btn').click(function () {
        $('.video-popup').fadeOut(200);
        $('.video-popup video').get(0).pause(); // 영상 멈추기
    });

    $('.video-popup').click(function (e) {
        if ($(e.target).is('.video-popup')) {
            $(this).fadeOut(200);
            $('.video-popup video').get(0).pause();
        }
    });
});


// guide scroll
$(".projecttop").on("click", function () {
    $('html, body').animate({
        scrollTop: 0
    }, 400)
    return false;
});
