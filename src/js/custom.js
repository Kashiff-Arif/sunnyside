$(document).ready(function () {
    sunnySide.init({
        select2: $(".selectpicker").map(function () {
            if ($(this).data("no-search")) {
                return $(this).select2({
                    minimumResultsForSearch: Infinity,
                });
            } else {
                return $(this).select2();
            }
        }),
    });
});

var self1;
// var advisoryBoard;
// var members;

var sunnySide = {
    init: function (options) {
        this.settings = options;

        self1 = this;
        this.megaMenu();
        this.utilities();
        this.sliderFunction();
        this.stickyHeader();
        this.configureModal();
    },
   megaMenu: function () {
    var $nav = $(".header nav");
    if (!$nav.length) return;

    var isMobile = function () {
        return window.matchMedia("(max-width: 991px)").matches;
    };

    var closeTimer = null;

    function openMega($item) {
        clearTimeout(closeTimer);

        $(".header .has-mega").not($item).removeClass("is-open")
            .find(".mega-toggle").attr("aria-expanded", "false");

        $item.addClass("is-open");
        $item.find(".mega-toggle").attr("aria-expanded", "true");

        if (isMobile()) {
            $nav.addClass("mega-open");
        }
    }

    function closeAllMega() {
        clearTimeout(closeTimer);
        $(".header .has-mega").removeClass("is-open");
        $(".header .mega-toggle").attr("aria-expanded", "false");
        $nav.removeClass("mega-open");
    }

    function closeMegaDelayed() {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(closeAllMega, 150);
    }

    // ---------- DESKTOP: hover ----------
    $(document).on("mouseenter", ".header .has-mega", function () {
        if (!isMobile()) {
            openMega($(this));
        }
    });

    $(document).on("mouseleave", ".header .has-mega", function () {
        if (!isMobile()) {
            closeMegaDelayed();
        }
    });

    // ---------- MOBILE: click ----------
    $(document).on("click", ".header .has-mega .mega-toggle", function (e) {

        if (!isMobile()) return;

        e.preventDefault();
        e.stopPropagation();

        var $parent = $(this).closest(".has-mega");
        var isOpen = $parent.hasClass("is-open");

        closeAllMega();

        if (!isOpen) {
            openMega($parent);
        }
    });

    $(document).on("click", function (e) {
        if (isMobile() && !$(e.target).closest(".has-mega").length) {
            closeAllMega();
        }
    });

    // ---------- KEYBOARD ACCESSIBILITY ----------

    $(document).on("focusin", ".header .has-mega", function () {
        if (!isMobile()) {
            openMega($(this));
        }
    });

    $(document).on("focusout", ".header .has-mega", function (e) {
        if (!isMobile() && !$.contains(this, e.relatedTarget)) {
            closeMegaDelayed();
        }
    });

    $(document).on("keydown", function (e) {
        if (e.key === "Escape" || e.keyCode === 27) {
            var $openItem = $(".header .has-mega.is-open");
            if ($openItem.length) {
                $openItem.find(".mega-toggle").focus();
                closeAllMega();
            }
        }
    });

    $(window).on("resize", function () {
        closeAllMega();
    });
},

    stickyHeader: function () {
        $(window).scroll(function () {
            if ($(this).scrollTop() > 40) {
                $(".header").addClass("sticky");
            } else {
                $(".header").removeClass("sticky");
            }
        });
        $(window).scroll(function () {
            if ($(this).scrollTop() > 40) {
                $(".blog-search").addClass("sticky");
            } else {
                $(".blog-search").removeClass("sticky");
            }
        });
    },

    utilities: function () {
        $(".header__menuIcon").on("click", function () {
            $("html").toggleClass("overflow-hidden");
            $("body").toggleClass("menu-active");
            $(this).attr("aria-expanded", $("body").hasClass("menu-active"));
            $(this).attr("aria-label", $("body").hasClass("menu-active") ? "Close navigation menu" : "Open navigation menu");
        });
         $(".stickColumn").stick_in_parent({ container: $(".stickWrapper"), offset_top: 120 }); 
    },

    sliderFunction: function () {

        var steps = new Swiper(".guidance-steps .swiper", {
            slidesPerView: 1,
            spaceBetween: 10,
            speed: 1000,
            navigation: {
                nextEl: ".guidance-steps .swiper-button-next",
                prevEl: ".guidance-steps .swiper-button-prev",
            },
            breakpoints: {
                992: {
                    slidesPerView: 4,
                    slidesPerGroup: 1,
                    spaceBetween: 29,
                },
                768: {
                    slidesPerView: 3,
                    slidesPerGroup: 1,
                    spaceBetween: 20,
                },
                501: {
                    slidesPerView: 2,
                    slidesPerGroup: 1,
                    spaceBetween: 20,
                },
            },
        });

        // =========================
        // ADVISORY BOARD (GSAP CONTROLLED)
        // =========================
        advisoryBoard = new Swiper(".board-members .swiper", {
            slidesPerView: 1.10,
            spaceBetween: 10,
            speed: 1000,
            allowTouchMove: true, 
            grabCursor: true,
            freeMode: true,
              navigation: {
                nextEl: ".board-members .swiper-button-next",
                prevEl: ".board-members .swiper-button-prev",
            },
            breakpoints: {
                1201: {
                    slidesPerView: 4,
                    spaceBetween: 29,
                    allowTouchMove: true, 
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 29,
                    allowTouchMove: true, 
                },
                768: {
                    slidesPerView: 3.3,
                    spaceBetween: 29,
                    allowTouchMove: true, 
                },
                667: {
                    slidesPerView: 2.2,
                    spaceBetween: 20,
                    allowTouchMove: true, 
                },
            },
        });
 
        // =========================
        // MEMBERS (GSAP CONTROLLED)
        // =========================
        testimonials = new Swiper(".testimonials .swiper", {
            slidesPerView: 1.10,
            spaceBetween: 10,
            speed: 1000,
            allowTouchMove: true, 
            grabCursor: true,
            freeMode: true, 
            navigation: {
                nextEl: ".testimonials .swiper-button-next",
                prevEl: ".testimonials .swiper-button-prev",
            },
            breakpoints: {
                1451: {
                    slidesPerView: 4,
                    slidesPerGroup: 1,
                    spaceBetween: 50,
                    // allowTouchMove: false, 
                },
                1200: {
                    slidesPerView: 4,
                    slidesPerGroup: 1,
                    spaceBetween: 25,
                    // allowTouchMove: false, 
                },
                992: {
                    slidesPerView: 4,
                    slidesPerGroup: 1,
                    spaceBetween: 25,
                    // allowTouchMove: false, 
                },
                768: {
                    slidesPerView: 3.3,
                    slidesPerGroup: 1,
                    spaceBetween: 20,
                    // allowTouchMove: true, 
                },
                667: {
                    slidesPerView: 2.2,
                    slidesPerGroup: 1,
                    spaceBetween: 20,
                    // allowTouchMove: true, 
                },
            },
        });

        // =========================
        // SAFE GSAP INIT
        // =========================
        // setTimeout(function () {
        //     initAdvisoryScroll();
        //     initMembersScroll();
        // }, 150);
    },
    configureModal: function () {

    // Open modal
    $("body").on("click", "*[data-toggle='custom-modal']", function (e) {
        e.preventDefault();

        $(".custom-modal").removeClass("large medium small");

        var url = $(this).attr("data-path");
        var size = $(this).attr("data-size");
        var class_name = $(this).attr("data-class");

        $.get(url, function (data) {

            $(".custom-modal .modal-body").html(data);

            if (size) {
                $(".custom-modal").addClass(size);
            }

            if (class_name) {
                $(".custom-modal").attr("id", class_name);
            }

            // Open
            $(".custom-modal").addClass("is-open");

            setTimeout(function () {
                $(".custom-modal .modal-body").addClass("show");
            }, 200);

            $("body").addClass("remove-scroll");
        });
    });


    // Overlay click → close modal
    $("body").on("click", ".custom-modal__overlay", function () {
        closeCustomModal();
    });


    // Close button → close modal
    $("body").on("click", ".popup-cross-icon", function () {
        closeCustomModal();
    });


    // Close function
    function closeCustomModal() {

        $(".custom-modal").removeClass("is-open");

        $(".custom-modal .modal-body").removeClass("show");

        setTimeout(function () {
            $(".custom-modal .modal-body").empty();

            $(".custom-modal").removeClass("large medium small");
            $(".custom-modal").removeAttr("id");

            $("body").removeClass("remove-scroll");
        }, 300);
    }
},

};


// =========================
// GSAP SETUP
// =========================
// document.addEventListener("DOMContentLoaded", () => {
//     gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

//     ScrollSmoother.create({
//         wrapper: "#smooth-wrapper",
//         content: "#smooth-content",
//         smooth: 1.6,
//         effects: true,
//     });
// });


// =========================
// ADVISORY SCROLL CONTROL
// =========================
// function initAdvisoryScroll() {

//     if (!advisoryBoard) return;

//     if (window.innerWidth <= 992) return;

//     let total = advisoryBoard.slides.length;
//     let perView = advisoryBoard.params.slidesPerView;

//     if (total <= perView) return;

//     let steps = total - 1;

//     ScrollTrigger.create({
//         trigger: ".board-members",
//         start: "top top",
//         end: () => "+=" + (steps * 250),
//         pin: true,
//         scrub: 0.8,
//         anticipatePin: 1,

//         onUpdate: (self) => {
//             let index = Math.round(self.progress * steps);
//             advisoryBoard.slideTo(index);
//         }
//     });
// }


// =========================
// MEMBERS SCROLL CONTROL
// =========================
// function initMembersScroll() {

//     if (!members) return;

//     if (window.innerWidth <= 992) return;

//     let total = members.slides.length;
//     let perView = members.params.slidesPerView;

//     if (total <= perView) return;

//     let steps = total - 1;

//     ScrollTrigger.create({
//         trigger: ".sunnyside-members",
//         start: "top top",
//         end: () => "+=" + (steps * 250),
//         pin: true,
//         scrub: 0.8,
//         anticipatePin: 1,

//         onUpdate: (self) => {
//             let index = Math.round(self.progress * steps);
//             members.slideTo(index);
//         }
//     });
// }
function initMarquees() {
    const marquees = document.querySelectorAll(".marquee-content");
    marquees.forEach((marquee) => {
        const wrapper = marquee.closest(".marquee-wrapper");
        if (!wrapper) return;
        marquee.querySelectorAll(".marquee-clone").forEach((clone) => {
            clone.remove();
        });

        const originalItems = [...marquee.children];
        if (wrapper.offsetWidth === 0) return;

        let contentWidth = marquee.scrollWidth;
        const wrapperWidth = wrapper.offsetWidth;

        while (contentWidth < wrapperWidth * 2) {
            originalItems.forEach((item) => {
                const clone = item.cloneNode(true);
                clone.classList.add("marquee-clone");
                marquee.appendChild(clone);
            });

            contentWidth = marquee.scrollWidth;
        }
    });
}
initMarquees();
window.addEventListener("resize", initMarquees);

