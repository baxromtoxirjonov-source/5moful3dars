// 1. Random sonni chiqarish (1 dan 100 gacha bo'lgan butun son)
let randomSon = Math.round(Math.random() * 100);

// 2. Random sonni 2 ga ko'paytirish
let kopaytma = randomSon * 2;

// 3. Random sonni 2 ga bo'lish
let bolinma = randomSon / 2;

// 4. 2 ga bo'lgandagi qoldiqni hisoblash
let qoldiq = randomSon % 2;

// 5. Barcha natijalarni alertda chiqarish
alert(`
    Randomdan chiqqan son: ${randomSon} edi.
    Uni 2 ga ko'paytirganda: ${kopaytma} hosil bo'ldi.
    Uni 2 ga bo'lganda: ${bolinma} hosil bo'ldi.
    va shu sonni 2 ga bo'lgandagi qoldiq: ${qoldiq} ga teng.
`);