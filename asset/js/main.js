/* ハンバーガーボタン */

$(function () {
    const hamburger = $(".js-hamburger");

    hamburger.on("click", function () {
        const $header = $(this).closest(".l-header");

        $(this).toggleClass("is-active"); // ボタン
        $header.toggleClass("is-active"); // 親ヘッダー
        $header.find(".l-header__nav").toggleClass("is-open"); // その中のnav

        // スクロール固定の処理は今回は使わない
        // if ($(this).hasClass("is-active")) {
        //     addScrollLock(); // ← 開いたのでスクロール固定
        // } else {
        //     removeScrollLock(); // ← 閉じたので解除
        // }

        return false;
    });
    // 画面のサイズが変わったら
    $(window).on("resize", function () {
        const $header = $(".l-header");
        // ボタンも閉じる
        hamburger.removeClass("is-active");
        // メニューを閉じる
        $header.removeClass("is-active"); // 親ヘッダー
        $header.find(".l-header__nav").removeClass("is-open"); // その中のnav
    });

    // メニュー内のページ内リンクがクリックされたとき
    $(".l-header__nav a[href]").on("click", function () {
        const $header = $(this).closest(".l-header");
        // ボタンも閉じる
        hamburger.removeClass("is-active");
        // メニューを閉じる
        $header.removeClass("is-active"); // 親ヘッダー
        $header.find(".l-header__nav").removeClass("is-open"); // その中のnav
    });
});

/* --------------------------------------------------
    body固定版（今回は使用しないが残しておく）
-------------------------------------------------- */

// 開くときにスクロール固定
// addScrollLock();
// → body に class="is-scroll-lock" を付ける
// → 画面のスクロール位置を保持したまま固定される

// 閉じるときにスクロール解除
// removeScrollLock();
// → body のスクロール固定を外し、元の位置に戻す

// --------------------------------------
// スクロールを固定する関数
// --------------------------------------
// function addScrollLock() {
//     scrollPosition = window.pageYOffset; // 現在のスクロール位置
//     $("body").addClass("is-scroll-lock").css({
//         position: "fixed",
//         top: -scrollPosition + "px",
//         width: "100%"
//     });
// }

// --------------------------------------
// スクロール固定を解除する関数
// --------------------------------------
// function removeScrollLock() {
//     $("body").removeClass("is-scroll-lock").css({
//         position: "",
//         top: "",
//         width: ""
//     });
//     $(window).scrollTop(scrollPosition); // 元の位置に戻す
// }

/* ここまで ハンバーガーボタン */

// ---------- スライダー スリック ----------
$(".slick").slick({
    slidesToShow: 1, // 表示するスライド数
    slidesToScroll: 1, // スクロールで動くスライド数
    centerMode: true, // センターモード
    centerPadding: "20px", // センターモードのパディング
    variableWidth: true, // スライドの幅を自動調整
    // autoplay: true, // 自動再生
    // autoplaySpeed: 3000, // 自動再生の速さ(mm秒)
    infinite: true, // 最後まできたら最初に戻る
    dots: false, // ドットの表示
    //dotsClass: 'dots-wrap', // ドットのcss調整用
    arrows: false, // 左右のナビゲーション
    fade: false, // フェード
    //cssEase: "linear"; // イージングを指定（ease, ease-in, linear）
    //rtl: true; // 逆方向
});

// ---------- ここまで スライダー スリック ----------

// ---------- アニメーション ----------
$(function () {
    const $targets = $(".js-scroll-trigger");

    if (!$targets.length) return;

    function scrollAnimation() {
        const scroll = $(window).scrollTop();
        const windowHeight = $(window).height();

        $targets.each(function () {
            const $el = $(this);
            if ($el.hasClass("is-animated")) return;

            const position = $el.offset().top;

            if (scroll > position - windowHeight * 0.7) {
                $el.addClass("is-animated");
            }
        });
    }

    // スクロール時にチェック（requestAnimationFrameでスロットリング）
    let ticking = false;
    $(window).on("scroll", function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                scrollAnimation();
                ticking = false;
            });
            ticking = true;
        }
    });

    // 初回チェック（ロード時にすでに見えている要素）
    scrollAnimation();
});

// ---------- ここまで アニメーション ----------
