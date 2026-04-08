const time = document.querySelector('.timesale_swiper');
const best = document.querySelector('.best_swiper');
const runner = document.querySelector('.runner_swiper');
const hero = document.querySelector('.hero_swiper');
console.log(time,best,runner,hero);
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
            slidesPerView:5.1,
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
            slidesPerView:5.1,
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
            slidesPerView:5.1,
        },
    },
});
const heroSwiper = new Swiper(hero,{
    loop:false,
    navigation:{
        prevEl:'.hero_swiper .prev',
        nextEl:'.hero_swiper .next',
    },
    
});