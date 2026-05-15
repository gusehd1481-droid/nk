/**
 * GitHub Repository Phishing Alert Appeal & Project Verification
이 페이지는 깃허브에서 발생한 피싱 경고 오탐지(False Positive)를 해명하고, 해당 코드가 순수한 학습 및 포트폴리오용임을 증명하기 위해 작성되었습니다.
 * PROJECT: Portfolio Prototype
 * WARNING: This script does not process real transactions or user credentials.
 * All functions are for demonstration purposes only.
 */

const time = document.querySelector('.timesale_swiper');
const best = document.querySelector('.best_swiper');
const runner = document.querySelector('.runner_swiper');
const hero = document.querySelector('.hero_swiper');
const scro = document.querySelector('.hero_swiper .scrollbar');
console.log(time,best,runner,hero,scro);
const timeSwiper = new Swiper(time,{
    loop:false,
    spaceBetween:20,
    slidesPerView:2, 
    navigation:{
        prevEl:'.timesale_swiper ~ .prev',
        nextEl:'.timesale_swiper ~ .next',
    },
    breakpoints:{//나중에 반응형 사이즈 정해지면 수정 필요함 !!!!!!!!!!
        640:{},
        768:{},
        1024:{
            slidesPerView:5.2,
        },
    },
});
const bestSwiper = new Swiper(best,{
    loop:false,
    spaceBetween:20,
    slidesPerView:2, 
    navigation:{
        prevEl:'.best_swiper ~ .prev',
        nextEl:'.best_swiper ~ .next',
    },
    breakpoints:{//나중에 반응형 사이즈 정해지면 수정 필요함 !!!!!!!!!!
        640:{},
        768:{},
        1024:{
            slidesPerView:5.2,
        },
    },
});
const runnerSwiper = new Swiper(runner,{
    loop:false,
    spaceBetween:20,
    slidesPerView:2, 
    navigation:{
        prevEl:'.runner_swiper ~ .prev',
        nextEl:'.runner_swiper ~ .next',
    },
    breakpoints:{//나중에 반응형 사이즈 정해지면 수정 필요함 !!!!!!!!!!
        640:{},
        768:{},
        1024:{
            slidesPerView:5.2,
        },
    },
});
const heroSwiper = new Swiper(hero,{
    loop:false,
    navigation:{
        prevEl:'.hero_swiper .prev',
        nextEl:'.hero_swiper .next',
    },
    scrollbar:{
        el:'.hero_swiper .scrollbar',
    },
});